import env from '../config/env.js';
import { AppError } from '../utils/AppError.js';

const STATE_CHANGING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

function extractOrigin(headerValue) {
  if (!headerValue) return null;
  try {
    return new URL(headerValue).origin;
  } catch {
    return null;
  }
}

/**
 * Validates Origin/Referer on state-changing browser requests to mitigate CSRF
 * alongside HttpOnly + SameSite cookies.
 */
export function validateOrigin(req, _res, next) {
  if (!STATE_CHANGING_METHODS.has(req.method)) {
    return next();
  }

  // Webhook routes use provider cryptographic signatures instead of browser origins
  if (req.path.startsWith('/webhooks/')) {
    return next();
  }

  const allowedOrigins =
    env.allowedOrigins && env.allowedOrigins.length > 0
      ? env.allowedOrigins
      : [extractOrigin(env.clientUrl)].filter(Boolean);

  const requestOrigin = extractOrigin(req.get('origin')) || extractOrigin(req.get('referer'));

  if (!requestOrigin) {
    return next(
      new AppError('Missing Origin header for state-changing request.', 403, 'ORIGIN_FORBIDDEN')
    );
  }

  if (allowedOrigins.length > 0 && !allowedOrigins.includes(requestOrigin)) {
    return next(
      new AppError('Origin mismatch for state-changing request.', 403, 'ORIGIN_FORBIDDEN')
    );
  }

  return next();
}
