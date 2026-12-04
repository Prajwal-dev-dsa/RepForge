import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import env from './config/env.js';
import healthRoutes from './routes/healthRoutes.js';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import planRoutes from './routes/planRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import membershipRoutes from './routes/membershipRoutes.js';
import webhookRoutes from './routes/webhookRoutes.js';
import { validateOrigin } from './middleware/csrfOrigin.js';
import { noStoreCache } from './middleware/noStore.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';
import { AppError } from './utils/AppError.js';

const app = express();

app.set('trust proxy', 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

app.use(
  cors({
    origin(origin, callback) {
      // Allow non-browser / same-origin requests without Origin header (e.g., health checks, curl)
      if (!origin) return callback(null, true);
      if (env.allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new AppError('Origin not allowed by CORS.', 403, 'ORIGIN_FORBIDDEN'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

if (!env.isProduction && !env.isTest) {
  app.use(morgan('dev'));
}

// Mount raw-body Razorpay webhook BEFORE express.json() so signature verification uses exact raw bytes
app.use('/api/v1/webhooks', webhookRoutes);

app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true, limit: '100kb' }));
app.use(cookieParser());

// Origin validation for state-changing browser API requests (CSRF mitigation)
app.use('/api/v1', validateOrigin);

app.use('/api/v1', healthRoutes);
app.use('/api/v1/auth', noStoreCache, authRoutes);
app.use('/api/v1/users', noStoreCache, userRoutes);
app.use('/api/v1/admin', noStoreCache, adminRoutes);
app.use('/api/v1/plans', planRoutes);
app.use('/api/v1/payments', noStoreCache, paymentRoutes);
app.use('/api/v1/memberships', noStoreCache, membershipRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
