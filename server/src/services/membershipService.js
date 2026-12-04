import mongoose from 'mongoose';
import Membership from '../models/Membership.js';
import Payment from '../models/Payment.js';
import PaymentOrder from '../models/PaymentOrder.js';
import User from '../models/User.js';
import { AppError } from '../utils/AppError.js';
import { addCalendarMonthsKolkata } from '../utils/membershipDates.js';

/**
 * Reconciles active/scheduled/expired membership statuses against `now`.
 */
export async function reconcileUserMembershipStatuses(userId, now = new Date(), session = null) {
  const opts = session ? { session } : {};
  await Membership.updateMany(
    { user: userId, status: { $in: ['active', 'scheduled'] }, expiresAt: { $lte: now } },
    { $set: { status: 'expired' } },
    opts
  );
  await Membership.updateMany(
    { user: userId, status: 'scheduled', startAt: { $lte: now }, expiresAt: { $gt: now } },
    { $set: { status: 'active' } },
    opts
  );
}

export async function reconcileAllMembershipStatuses(now = new Date()) {
  await Membership.updateMany(
    { status: { $in: ['active', 'scheduled'] }, expiresAt: { $lte: now } },
    { $set: { status: 'expired' } }
  );
  await Membership.updateMany(
    { status: 'scheduled', startAt: { $lte: now }, expiresAt: { $gt: now } },
    { $set: { status: 'active' } }
  );
}

/**
 * Pure scheduling helper: determines startAt, expiresAt, and status for a new
 * membership given the latest valid membership's expiresAt.
 */
export function computeNextMembershipWindow({ latestValidExpiresAt, durationMonths, now = new Date() }) {
  const hasFutureValid =
    latestValidExpiresAt && new Date(latestValidExpiresAt).getTime() > now.getTime();

  const startAt = hasFutureValid ? new Date(latestValidExpiresAt) : new Date(now);
  const expiresAt = addCalendarMonthsKolkata(startAt, durationMonths);
  const status = hasFutureValid ? 'scheduled' : 'active';

  return { startAt, expiresAt, status };
}

/**
 * Transaction-safe, idempotent fulfilment of a captured Razorpay payment.
 * Guarantees at most one Membership per PaymentOrder and sequential non-overlapping renewals.
 */
export async function fulfilCapturedOrder({ paymentOrderId, razorpayPaymentData }) {
  if (!razorpayPaymentData || razorpayPaymentData.status !== 'captured') {
    throw new AppError(
      'Cannot fulfil membership: payment is not captured.',
      400,
      'PAYMENT_NOT_CAPTURED'
    );
  }

  const session = await mongoose.startSession();
  let result = null;

  try {
    await session.withTransaction(async () => {
      const now = new Date();
      const order = await PaymentOrder.findById(paymentOrderId).session(session);
      if (!order) {
        throw new AppError('Payment order not found.', 404, 'ORDER_NOT_FOUND');
      }

      // Serialize concurrent membership scheduling per user inside the transaction
      await User.findOneAndUpdate(
        { _id: order.user },
        { $set: { updatedAt: now } },
        { session }
      );

      // Upsert captured Payment record idempotently
      const capturedAt = razorpayPaymentData.created_at
        ? new Date(razorpayPaymentData.created_at * 1000)
        : now;

      const payment = await Payment.findOneAndUpdate(
        { razorpayPaymentId: razorpayPaymentData.id },
        {
          $setOnInsert: {
            user: order.user,
            paymentOrder: order._id,
            razorpayPaymentId: razorpayPaymentData.id,
            razorpayOrderId: order.razorpayOrderId,
            amountPaise: order.amountPaise,
            currency: order.currency,
          },
          $set: {
            status: 'captured',
            method: razorpayPaymentData.method || null,
            verifiedAt: now,
            capturedAt,
          },
        },
        { upsert: true, new: true, session }
      );

      // Check idempotency: has this order already been fulfilled?
      const existingMembership = await Membership.findOne({ paymentOrder: order._id }).session(session);
      if (existingMembership) {
        if (order.status !== 'paid') {
          order.status = 'paid';
          await order.save({ session });
        }
        result = { membership: existingMembership, payment, order, alreadyFulfilled: true };
        return;
      }

      await reconcileUserMembershipStatuses(order.user, now, session);

      const latestValid = await Membership.findOne({
        user: order.user,
        status: { $in: ['active', 'scheduled'] },
        expiresAt: { $gt: now },
      })
        .sort({ expiresAt: -1 })
        .session(session);

      const { startAt, expiresAt, status } = computeNextMembershipWindow({
        latestValidExpiresAt: latestValid?.expiresAt || null,
        durationMonths: order.planSnapshot.durationMonths,
        now,
      });

      const [membership] = await Membership.create(
        [
          {
            user: order.user,
            plan: order.plan,
            planSnapshot: order.planSnapshot,
            paymentOrder: order._id,
            payment: payment._id,
            startAt,
            expiresAt,
            status,
          },
        ],
        { session }
      );

      order.status = 'paid';
      await order.save({ session });

      result = { membership, payment, order, alreadyFulfilled: false };
    });
  } finally {
    await session.endSession();
  }

  return result;
}

export async function getMyMemberships(userId) {
  const now = new Date();
  await reconcileUserMembershipStatuses(userId, now);

  const memberships = await Membership.find({ user: userId }).sort({ startAt: -1 });
  const currentMembership = memberships.find((m) => m.status === 'active') || null;
  const scheduledMemberships = memberships
    .filter((m) => m.status === 'scheduled')
    .sort((a, b) => a.startAt - b.startAt);

  return {
    currentMembership,
    scheduledMemberships,
    history: memberships,
  };
}
