import crypto from 'node:crypto';
import mongoose from 'mongoose';
import env from '../config/env.js';
import MembershipPlan from '../models/MembershipPlan.js';
import PaymentOrder from '../models/PaymentOrder.js';
import Payment from '../models/Payment.js';
import Membership from '../models/Membership.js';
import User from '../models/User.js';
import WebhookEvent from '../models/WebhookEvent.js';
import { AppError } from '../utils/AppError.js';
import * as razorpayService from './razorpayService.js';
import * as membershipService from './membershipService.js';

function buildPlanSnapshot(plan) {
  return {
    name: plan.name,
    subtitle: plan.subtitle || '',
    slug: plan.slug,
    durationMonths: plan.durationMonths,
    pricePaise: plan.pricePaise,
    currency: plan.currency,
  };
}

function buildCheckoutPayload({ order, user }) {
  return {
    internalOrderId: order._id.toString(),
    razorpayOrderId: order.razorpayOrderId,
    razorpayKeyId: env.razorpayKeyId,
    amountPaise: order.amountPaise,
    currency: order.currency,
    plan: order.planSnapshot,
    prefill: {
      name: user.name,
      email: user.email,
      contact: user.phone || undefined,
    },
  };
}

export async function createCheckoutOrder({ user, planId, idempotencyKey }) {
  const planQuery = mongoose.Types.ObjectId.isValid(planId)
    ? { _id: planId }
    : { slug: String(planId).trim().toLowerCase() };

  const plan = await MembershipPlan.findOne(planQuery);
  if (!plan || !plan.isActive) {
    throw new AppError('Selected membership plan is not available.', 404, 'PLAN_UNAVAILABLE');
  }

  // Idempotency check
  const existingOrder = await PaymentOrder.findOne({
    user: user._id,
    idempotencyKey,
  });

  if (existingOrder) {
    if (existingOrder.plan.toString() !== plan._id.toString()) {
      throw new AppError(
        'Idempotency key already used for a different plan.',
        409,
        'IDEMPOTENCY_CONFLICT'
      );
    }
    if (existingOrder.razorpayOrderId) {
      return buildCheckoutPayload({ order: existingOrder, user });
    }
  }

  const receipt = `rf_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
  const planSnapshot = buildPlanSnapshot(plan);

  let order = existingOrder;
  if (!order) {
    try {
      order = await PaymentOrder.create({
        user: user._id,
        plan: plan._id,
        planSnapshot,
        amountPaise: plan.pricePaise,
        currency: plan.currency,
        receipt,
        idempotencyKey,
        status: 'created',
      });
    } catch (err) {
      if (err.code === 11000) {
        const concurrent = await PaymentOrder.findOne({ user: user._id, idempotencyKey });
        if (concurrent && concurrent.razorpayOrderId) {
          return buildCheckoutPayload({ order: concurrent, user });
        }
      }
      throw err;
    }
  }

  try {
    const rzOrder = await razorpayService.createRazorpayOrder({
      amountPaise: order.amountPaise,
      currency: order.currency,
      receipt: order.receipt,
      notes: {
        internalOrderId: order._id.toString(),
        userId: user._id.toString(),
        planSlug: plan.slug,
      },
    });

    order.razorpayOrderId = rzOrder.id;
    order.status = 'pending';
    await order.save();
  } catch (err) {
    order.status = 'failed';
    order.failureCode = err.error?.code || 'RAZORPAY_ORDER_FAILED';
    order.failureDescription = err.error?.description || err.message;
    await order.save();
    throw new AppError(
      'Unable to initialize payment order with Razorpay.',
      502,
      'PAYMENT_GATEWAY_ERROR'
    );
  }

  return buildCheckoutPayload({ order, user });
}

export async function verifyCheckoutPayment({
  user,
  razorpayOrderId,
  razorpayPaymentId,
  razorpaySignature,
}) {
  const order = await PaymentOrder.findOne({
    razorpayOrderId,
    user: user._id,
  });

  if (!order) {
    throw new AppError('Payment order not found for this account.', 404, 'ORDER_NOT_FOUND');
  }

  const sigValid = razorpayService.verifyCheckoutSignature({
    razorpayOrderId: order.razorpayOrderId,
    razorpayPaymentId,
    razorpaySignature,
  });

  if (!sigValid) {
    throw new AppError('Invalid payment signature.', 400, 'INVALID_SIGNATURE');
  }

  let rzPayment;
  try {
    rzPayment = await razorpayService.fetchRazorpayPayment(razorpayPaymentId);
  } catch {
    order.status = 'verification_pending';
    await order.save();
    return {
      status: 'verification_pending',
      orderId: order._id.toString(),
      razorpayOrderId: order.razorpayOrderId,
      membership: null,
    };
  }

  if (rzPayment.order_id !== order.razorpayOrderId) {
    throw new AppError('Payment does not belong to this order.', 400, 'ORDER_MISMATCH');
  }

  if (Number(rzPayment.amount) !== order.amountPaise) {
    throw new AppError('Payment amount does not match order amount.', 400, 'AMOUNT_MISMATCH');
  }

  if (String(rzPayment.currency || '').toUpperCase() !== order.currency) {
    throw new AppError('Payment currency does not match order currency.', 400, 'CURRENCY_MISMATCH');
  }

  if (rzPayment.status === 'captured') {
    const fulfilled = await membershipService.fulfilCapturedOrder({
      paymentOrderId: order._id,
      razorpayPaymentData: rzPayment,
    });

    return {
      status: 'captured',
      orderId: order._id.toString(),
      razorpayOrderId: order.razorpayOrderId,
      razorpayPaymentId: rzPayment.id,
      membership: fulfilled.membership,
    };
  }

  // Record non-captured payment attempt without activating membership
  await Payment.findOneAndUpdate(
    { razorpayPaymentId: rzPayment.id },
    {
      $setOnInsert: {
        user: order.user,
        paymentOrder: order._id,
        razorpayPaymentId: rzPayment.id,
        razorpayOrderId: order.razorpayOrderId,
        amountPaise: order.amountPaise,
        currency: order.currency,
      },
      $set: {
        status: rzPayment.status === 'failed' ? 'failed' : 'authorized',
        method: rzPayment.method || null,
        failureCode: rzPayment.error_code || null,
        failureDescription: rzPayment.error_description || null,
      },
    },
    { upsert: true, new: true }
  );

  order.status = rzPayment.status === 'failed' ? 'failed' : 'pending';
  await order.save();

  return {
    status: rzPayment.status === 'failed' ? 'failed' : 'authorized',
    orderId: order._id.toString(),
    razorpayOrderId: order.razorpayOrderId,
    razorpayPaymentId: rzPayment.id,
    membership: null,
  };
}

export async function getOrderStatusAndReconcile({ user, orderId }) {
  const query = mongoose.Types.ObjectId.isValid(orderId)
    ? { _id: orderId, user: user._id }
    : { razorpayOrderId: orderId, user: user._id };

  const order = await PaymentOrder.findOne(query);
  if (!order) {
    throw new AppError('Payment order not found.', 404, 'ORDER_NOT_FOUND');
  }

  let membership = await Membership.findOne({ paymentOrder: order._id });

  // Reconcile against Razorpay if not yet paid
  if (order.status !== 'paid' && order.razorpayOrderId && razorpayService.isRazorpayConfigured()) {
    try {
      const rzPayments = await razorpayService.fetchRazorpayOrderPayments(order.razorpayOrderId);
      const items = rzPayments?.items || [];
      const captured = items.find(
        (p) =>
          p.status === 'captured' &&
          Number(p.amount) === order.amountPaise &&
          String(p.currency || '').toUpperCase() === order.currency
      );

      if (captured) {
        const fulfilled = await membershipService.fulfilCapturedOrder({
          paymentOrderId: order._id,
          razorpayPaymentData: captured,
        });
        membership = fulfilled.membership;
        order.status = 'paid';
      }
    } catch {
      // Preserve current order state safely if Razorpay is temporarily unreachable
    }
  }

  const latestPayment = await Payment.findOne({ paymentOrder: order._id }).sort({ createdAt: -1 });

  return {
    orderId: order._id.toString(),
    razorpayOrderId: order.razorpayOrderId,
    status: order.status,
    amountPaise: order.amountPaise,
    currency: order.currency,
    plan: order.planSnapshot,
    payment: latestPayment,
    membership,
  };
}

export async function getMemberPaymentHistory({ userId, page = 1, limit = 10, status = 'all' }) {
  const query = { user: userId };
  if (status && status !== 'all') {
    query.status = status;
  }

  const skip = (page - 1) * limit;
  const [items, total] = await Promise.all([
    Payment.find(query)
      .populate('paymentOrder', 'planSnapshot receipt status')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Payment.countDocuments(query),
  ]);

  return {
    items: items.map((p) => ({
      id: p._id.toString(),
      razorpayOrderId: p.razorpayOrderId,
      razorpayPaymentId: p.razorpayPaymentId,
      planName: p.paymentOrder?.planSnapshot?.name || 'Membership Plan',
      amountPaise: p.amountPaise,
      currency: p.currency,
      status: p.status,
      method: p.method,
      capturedAt: p.capturedAt,
      createdAt: p.createdAt,
    })),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  };
}

export async function getAdminTransactions({ page = 1, limit = 10, status = 'all', search = '' }) {
  const query = {};
  if (status && status !== 'all') {
    query.status = status;
  }
  if (search.trim()) {
    const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escaped, 'i');
    query.$or = [{ razorpayOrderId: regex }, { razorpayPaymentId: regex }];
  }

  const skip = (page - 1) * limit;
  const [items, total] = await Promise.all([
    Payment.find(query)
      .populate('user', 'name email')
      .populate('paymentOrder', 'planSnapshot receipt')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Payment.countDocuments(query),
  ]);

  return {
    items: items.map((p) => ({
      id: p._id.toString(),
      razorpayOrderId: p.razorpayOrderId,
      razorpayPaymentId: p.razorpayPaymentId,
      memberName: p.user?.name || 'Member',
      memberEmail: p.user?.email || '',
      planName: p.paymentOrder?.planSnapshot?.name || 'Membership Plan',
      amountPaise: p.amountPaise,
      currency: p.currency,
      status: p.status,
      method: p.method,
      createdAt: p.createdAt,
    })),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  };
}

export async function getAdminOverviewMetrics() {
  await membershipService.reconcileAllMembershipStatuses();

  const [
    totalMembers,
    activeMemberships,
    expiredMemberships,
    revenueAgg,
    recentRegistrations,
    recentPayments,
  ] = await Promise.all([
    User.countDocuments({ role: 'member' }),
    Membership.countDocuments({ status: 'active' }),
    Membership.countDocuments({ status: 'expired' }),
    Payment.aggregate([
      { $match: { status: 'captured' } },
      { $group: { _id: null, total: { $sum: '$amountPaise' } } },
    ]),
    User.find({ role: 'member' }).sort({ createdAt: -1 }).limit(5),
    Payment.find()
      .populate('user', 'name email')
      .populate('paymentOrder', 'planSnapshot')
      .sort({ createdAt: -1 })
      .limit(5),
  ]);

  return {
    totalMembers,
    activeMemberships,
    expiredMemberships,
    totalRevenuePaise: revenueAgg[0]?.total || 0,
    recentRegistrations: recentRegistrations.map((u) => u.toSafeJSON()),
    recentTransactions: recentPayments.map((p) => ({
      id: p._id.toString(),
      memberName: p.user?.name || 'Member',
      planName: p.paymentOrder?.planSnapshot?.name || 'Membership Plan',
      amountPaise: p.amountPaise,
      status: p.status,
      createdAt: p.createdAt,
    })),
  };
}

export async function processRazorpayWebhook({ rawBodyBuffer, signature, eventIdHeader }) {
  if (!env.razorpayWebhookSecret) {
    throw new AppError('Webhook processing is disabled.', 503, 'WEBHOOK_DISABLED');
  }

  const valid = razorpayService.verifyWebhookSignature({ rawBodyBuffer, signature });
  if (!valid) {
    throw new AppError('Invalid webhook signature.', 400, 'INVALID_WEBHOOK_SIGNATURE');
  }

  const payload = JSON.parse(rawBodyBuffer.toString('utf8'));
  const eventId = eventIdHeader || payload.id || `${payload.event}_${payload.created_at}`;
  const eventType = payload.event || 'unknown';

  const existingEvent = await WebhookEvent.findOne({ provider: 'razorpay', eventId });
  if (existingEvent && existingEvent.processingStatus === 'processed') {
    return { duplicate: true, eventId };
  }

  const eventRecord =
    existingEvent ||
    (await WebhookEvent.create({
      provider: 'razorpay',
      eventId,
      eventType,
      processingStatus: 'received',
    }));

  try {
    const rzPayment = payload.payload?.payment?.entity;
    if (eventType === 'payment.captured' && rzPayment?.order_id) {
      const order = await PaymentOrder.findOne({ razorpayOrderId: rzPayment.order_id });
      if (
        order &&
        Number(rzPayment.amount) === order.amountPaise &&
        String(rzPayment.currency || '').toUpperCase() === order.currency
      ) {
        await membershipService.fulfilCapturedOrder({
          paymentOrderId: order._id,
          razorpayPaymentData: rzPayment,
        });
      }
      eventRecord.processingStatus = 'processed';
    } else if (eventType === 'payment.failed' && rzPayment?.order_id) {
      const order = await PaymentOrder.findOne({ razorpayOrderId: rzPayment.order_id });
      if (order && order.status !== 'paid') {
        await Payment.findOneAndUpdate(
          { razorpayPaymentId: rzPayment.id },
          {
            $setOnInsert: {
              user: order.user,
              paymentOrder: order._id,
              razorpayPaymentId: rzPayment.id,
              razorpayOrderId: order.razorpayOrderId,
              amountPaise: order.amountPaise,
              currency: order.currency,
            },
            $set: {
              status: 'failed',
              failureCode: rzPayment.error_code || null,
              failureDescription: rzPayment.error_description || null,
            },
          },
          { upsert: true }
        );
        order.status = 'failed';
        await order.save();
      }
      eventRecord.processingStatus = 'processed';
    } else {
      eventRecord.processingStatus = 'ignored';
    }

    eventRecord.processedAt = new Date();
    await eventRecord.save();
    return { duplicate: false, eventId, status: eventRecord.processingStatus };
  } catch (err) {
    eventRecord.processingStatus = 'failed';
    eventRecord.errorMessage = err.message;
    await eventRecord.save();
    throw err;
  }
}
