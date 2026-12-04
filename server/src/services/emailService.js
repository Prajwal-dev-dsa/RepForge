import env from '../config/env.js';

export function isEmailConfigured() {
  return Boolean(env.smtpHost && env.smtpUser && env.smtpPassword && env.emailFrom);
}

/**
 * Email delivery adapter.
 * Intentionally fails clearly when SMTP is not configured rather than
 * pretending an email was sent or exposing reset tokens.
 */
export async function sendPasswordResetEmail({ to, resetUrl }) {
  if (!isEmailConfigured()) {
    throw new Error('SMTP email provider is not configured.');
  }
  // Placeholder for SMTP transport integration when credentials are supplied.
  void to;
  void resetUrl;
}
