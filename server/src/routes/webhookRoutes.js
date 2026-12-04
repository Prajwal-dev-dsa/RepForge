import express, { Router } from 'express';
import * as paymentController from '../controllers/paymentController.js';

const router = Router();

router.post(
  '/razorpay',
  express.raw({ type: 'application/json', limit: '256kb' }),
  paymentController.handleRazorpayWebhook
);

export default router;
