import { sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import * as paymentService from '../services/paymentService.js';

export const createOrder = asyncHandler(async (req, res) => {
  const checkout = await paymentService.createCheckoutOrder({
    user: req.user,
    planId: req.body.planId,
    idempotencyKey: req.body.idempotencyKey,
  });

  return sendSuccess(res, {
    statusCode: 201,
    message: 'Razorpay order created.',
    data: checkout,
  });
});

export const verifyPayment = asyncHandler(async (req, res) => {
  const result = await paymentService.verifyCheckoutPayment({
    user: req.user,
    razorpayOrderId: req.body.razorpay_order_id,
    razorpayPaymentId: req.body.razorpay_payment_id,
    razorpaySignature: req.body.razorpay_signature,
  });

  return sendSuccess(res, {
    message: 'Payment verification processed.',
    data: result,
  });
});

export const getOrderStatus = asyncHandler(async (req, res) => {
  const result = await paymentService.getOrderStatusAndReconcile({
    user: req.user,
    orderId: req.params.orderId,
  });

  return sendSuccess(res, {
    message: 'Order status retrieved.',
    data: result,
  });
});

export const getMyPaymentHistory = asyncHandler(async (req, res) => {
  const result = await paymentService.getMemberPaymentHistory({
    userId: req.user._id,
    ...req.query,
  });

  return sendSuccess(res, {
    message: 'Payment history retrieved.',
    data: result,
  });
});

export const handleRazorpayWebhook = asyncHandler(async (req, res) => {
  const signature = req.get('x-razorpay-signature');
  const eventIdHeader = req.get('x-razorpay-event-id');
  const result = await paymentService.processRazorpayWebhook({
    rawBodyBuffer: req.body,
    signature,
    eventIdHeader,
  });

  return sendSuccess(res, {
    message: 'Webhook processed.',
    data: result,
  });
});
