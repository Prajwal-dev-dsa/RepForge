import crypto from 'node:crypto';
import Razorpay from 'razorpay';
import env from '../config/env.js';
import { AppError } from '../utils/AppError.js';

let razorpayClient = null;

export function isRazorpayConfigured() {
  return Boolean(env.razorpayKeyId && env.razorpayKeySecret);
}

export function getRazorpayClient() {
  if (!isRazorpayConfigured()) {
    throw new AppError(
      'Razorpay credentials are not configured on the server.',
      503,
      'RAZORPAY_NOT_CONFIGURED'
    );
  }
  if (!razorpayClient) {
    razorpayClient = new Razorpay({
      key_id: env.razorpayKeyId,
      key_secret: env.razorpayKeySecret,
    });
  }
  return razorpayClient;
}

export function verifyCheckoutSignature({
  razorpayOrderId,
  razorpayPaymentId,
  razorpaySignature,
  secret = env.razorpayKeySecret,
}) {
  if (
    typeof razorpayOrderId !== 'string' ||
    typeof razorpayPaymentId !== 'string' ||
    typeof razorpaySignature !== 'string' ||
    !secret
  ) {
    return false;
  }

  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  const actualBuf = Buffer.from(razorpaySignature, 'utf8');

  if (expectedBuf.length !== actualBuf.length) {
    return false;
  }

  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

export function verifyWebhookSignature({
  rawBodyBuffer,
  signature,
  webhookSecret = env.razorpayWebhookSecret,
}) {
  if (!Buffer.isBuffer(rawBodyBuffer) || typeof signature !== 'string' || !webhookSecret) {
    return false;
  }

  const expected = crypto
    .createHmac('sha256', webhookSecret)
    .update(rawBodyBuffer)
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  const actualBuf = Buffer.from(signature, 'utf8');

  if (expectedBuf.length !== actualBuf.length) {
    return false;
  }

  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

export async function createRazorpayOrder({ amountPaise, currency = 'INR', receipt, notes = {} }) {
  const client = getRazorpayClient();
  return client.orders.create({
    amount: amountPaise,
    currency,
    receipt,
    notes,
  });
}

export async function fetchRazorpayPayment(razorpayPaymentId) {
  const client = getRazorpayClient();
  return client.payments.fetch(razorpayPaymentId);
}

export async function fetchRazorpayOrderPayments(razorpayOrderId) {
  const client = getRazorpayClient();
  return client.orders.fetchPayments(razorpayOrderId);
}
