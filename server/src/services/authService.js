import bcrypt from 'bcrypt';
import env from '../config/env.js';
import User from '../models/User.js';
import RefreshSession from '../models/RefreshSession.js';
import PasswordResetToken from '../models/PasswordResetToken.js';
import { AppError } from '../utils/AppError.js';
import {
  generateJti,
  generateOpaqueToken,
  hashToken,
  signAccessToken,
  signRefreshToken,
  timingSafeHashEquals,
  verifyRefreshToken,
} from '../utils/tokens.js';
import { isEmailConfigured, sendPasswordResetEmail } from './emailService.js';

const BCRYPT_ROUNDS = 12;

function getRefreshExpiryDate() {
  return new Date(Date.now() + env.refreshTokenTtlDays * 24 * 60 * 60 * 1000);
}

async function createSessionForUser(user, metadata = {}) {
  const jti = generateJti();
  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user, jti);

  await RefreshSession.create({
    userId: user._id,
    jti,
    tokenHash: hashToken(refreshToken),
    expiresAt: getRefreshExpiryDate(),
    userAgent: metadata.userAgent || null,
    ipAddress: metadata.ipAddress || null,
  });

  return {
    user: user.toSafeJSON(),
    accessToken,
    refreshToken,
  };
}

export async function registerMember({ name, email, password, phone = '' }, metadata = {}) {
  const normalizedEmail = email.trim().toLowerCase();
  const existing = await User.findOne({ email: normalizedEmail }).lean();
  if (existing) {
    throw new AppError('An account with this email already exists.', 409, 'EMAIL_EXISTS');
  }

  const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    phone: phone.trim(),
    passwordHash,
    role: 'member',
  });

  return createSessionForUser(user, metadata);
}

export async function loginUser({ email, password }, metadata = {}) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail }).select('+passwordHash');

  if (!user) {
    throw new AppError('Invalid email or password.', 401, 'INVALID_CREDENTIALS');
  }

  const passwordValid = await bcrypt.compare(password, user.passwordHash);
  if (!passwordValid) {
    throw new AppError('Invalid email or password.', 401, 'INVALID_CREDENTIALS');
  }

  if (!user.isActive) {
    throw new AppError('This account has been deactivated.', 403, 'ACCOUNT_INACTIVE');
  }

  return createSessionForUser(user, metadata);
}

export async function rotateRefreshSession(rawRefreshToken, metadata = {}) {
  if (!rawRefreshToken) {
    throw new AppError('Refresh token is missing.', 401, 'UNAUTHORIZED');
  }

  let payload;
  try {
    payload = verifyRefreshToken(rawRefreshToken);
  } catch {
    throw new AppError('Invalid or expired refresh token.', 401, 'INVALID_REFRESH_TOKEN');
  }

  const session = await RefreshSession.findOne({ jti: payload.jti });
  if (!session) {
    throw new AppError('Session not found.', 401, 'SESSION_NOT_FOUND');
  }

  // Reuse detection: if an already-revoked token is presented, revoke all sessions for this user
  if (session.revokedAt) {
    await RefreshSession.updateMany(
      { userId: session.userId, revokedAt: null },
      { $set: { revokedAt: new Date() } }
    );
    throw new AppError(
      'Refresh token reuse detected. All sessions have been revoked.',
      401,
      'TOKEN_REUSE_DETECTED'
    );
  }

  if (session.expiresAt <= new Date()) {
    throw new AppError('Refresh session has expired.', 401, 'SESSION_EXPIRED');
  }

  const presentedHash = hashToken(rawRefreshToken);
  if (!timingSafeHashEquals(session.tokenHash, presentedHash)) {
    throw new AppError('Invalid refresh session.', 401, 'INVALID_REFRESH_TOKEN');
  }

  const user = await User.findById(session.userId);
  if (!user || !user.isActive) {
    throw new AppError('Account is inactive or unavailable.', 401, 'UNAUTHORIZED');
  }

  const newJti = generateJti();
  const now = new Date();
  const revoked = await RefreshSession.findOneAndUpdate(
    { _id: session._id, revokedAt: null },
    { $set: { revokedAt: now, replacedByJti: newJti } },
    { new: true }
  );

  if (!revoked) {
    throw new AppError('Session rotation conflict. Please sign in again.', 401, 'SESSION_CONFLICT');
  }

  const accessToken = signAccessToken(user);
  const newRefreshToken = signRefreshToken(user, newJti);

  await RefreshSession.create({
    userId: user._id,
    jti: newJti,
    tokenHash: hashToken(newRefreshToken),
    expiresAt: getRefreshExpiryDate(),
    userAgent: metadata.userAgent || null,
    ipAddress: metadata.ipAddress || null,
  });

  return {
    user: user.toSafeJSON(),
    accessToken,
    refreshToken: newRefreshToken,
  };
}

export async function logoutSession(rawRefreshToken) {
  if (!rawRefreshToken) return;
  try {
    const payload = verifyRefreshToken(rawRefreshToken);
    await RefreshSession.updateOne(
      { jti: payload.jti, revokedAt: null },
      { $set: { revokedAt: new Date() } }
    );
  } catch {
    // Idempotent logout: ignore invalid/expired token
  }
}

export async function logoutAllUserSessions(userId) {
  await RefreshSession.updateMany(
    { userId, revokedAt: null },
    { $set: { revokedAt: new Date() } }
  );
}

export async function requestPasswordReset(email) {
  if (!isEmailConfigured()) {
    throw new AppError(
      'Password reset email delivery is not configured yet.',
      503,
      'EMAIL_NOT_CONFIGURED'
    );
  }

  const normalizedEmail = email.trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail });

  // Generic response even if user does not exist
  if (!user || !user.isActive) {
    return;
  }

  const rawToken = generateOpaqueToken(32);
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + 30 * 60 * 1000);

  await PasswordResetToken.create({
    userId: user._id,
    tokenHash,
    expiresAt,
  });

  const resetUrl = `${env.clientUrl}/reset-password?token=${rawToken}`;
  await sendPasswordResetEmail({ to: user.email, resetUrl });
}

export async function resetPasswordWithToken({ token, password }) {
  const tokenHash = hashToken(token);
  const now = new Date();

  const record = await PasswordResetToken.findOneAndUpdate(
    {
      tokenHash,
      usedAt: null,
      expiresAt: { $gt: now },
    },
    { $set: { usedAt: now } },
    { new: true }
  );

  if (!record) {
    throw new AppError('Invalid or expired password reset token.', 400, 'INVALID_RESET_TOKEN');
  }

  const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
  await User.updateOne({ _id: record.userId }, { $set: { passwordHash } });
  await logoutAllUserSessions(record.userId);
}
