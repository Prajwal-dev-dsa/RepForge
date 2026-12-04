import { Router } from 'express';
import mongoose from 'mongoose';
import env from '../config/env.js';
import { sendSuccess } from '../utils/apiResponse.js';

const router = Router();

router.get('/health', (_req, res) => {
  const dbReadyState = mongoose.connection.readyState;
  const dbStatusMap = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  return sendSuccess(res, {
    message: 'RepForge API is healthy',
    data: {
      status: 'ok',
      environment: env.nodeEnv,
      database: dbStatusMap[dbReadyState] || 'unknown',
      timestamp: new Date().toISOString(),
    },
  });
});

export default router;
