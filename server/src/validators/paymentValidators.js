import { z } from 'zod';

export const createOrderSchema = z.object({
  planId: z.string().trim().min(1, 'Plan ID is required'),
  idempotencyKey: z
    .string()
    .trim()
    .min(8, 'Idempotency key must be at least 8 characters')
    .max(128, 'Idempotency key is too long'),
});

export const verifyPaymentSchema = z.object({
  razorpay_order_id: z.string().trim().min(1, 'razorpay_order_id is required'),
  razorpay_payment_id: z.string().trim().min(1, 'razorpay_payment_id is required'),
  razorpay_signature: z.string().trim().min(1, 'razorpay_signature is required'),
});

export const paymentHistoryQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
  status: z
    .enum(['all', 'created', 'authorized', 'captured', 'failed', 'refunded', 'verification_pending'])
    .optional()
    .default('all'),
});

export const adminTransactionsQuerySchema = paymentHistoryQuerySchema.extend({
  search: z.string().trim().max(100).optional().default(''),
});
