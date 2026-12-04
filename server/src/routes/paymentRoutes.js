import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import * as paymentController from '../controllers/paymentController.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import {
  createOrderSchema,
  paymentHistoryQuerySchema,
  verifyPaymentSchema,
} from '../validators/paymentValidators.js';

const router = Router();

const orderRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many checkout attempts. Please wait a moment.',
    code: 'RATE_LIMITED',
    errors: [],
  },
});

router.use(requireAuth);

router.post('/orders', orderRateLimiter, validate(createOrderSchema), paymentController.createOrder);
router.post('/verify', validate(verifyPaymentSchema), paymentController.verifyPayment);
router.get('/orders/:orderId/status', paymentController.getOrderStatus);
router.get('/:orderId/status', paymentController.getOrderStatus);
router.get('/history', validate(paymentHistoryQuerySchema, 'query'), paymentController.getMyPaymentHistory);
router.get('/me', validate(paymentHistoryQuerySchema, 'query'), paymentController.getMyPaymentHistory);

export default router;
