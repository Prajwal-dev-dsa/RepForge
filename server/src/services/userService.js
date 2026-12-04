import bcrypt from 'bcrypt';
import User from '../models/User.js';
import RefreshSession from '../models/RefreshSession.js';
import { AppError } from '../utils/AppError.js';

const BCRYPT_ROUNDS = 12;

export async function updateOwnProfile(userId, { name, phone }) {
  const updated = await User.findByIdAndUpdate(
    userId,
    {
      $set: {
        name: name.trim(),
        phone: (phone || '').trim(),
      },
    },
    { new: true, runValidators: true }
  );

  if (!updated) {
    throw new AppError('User not found.', 404, 'NOT_FOUND');
  }

  return updated.toSafeJSON();
}

export async function changeOwnPassword(userId, { currentPassword, newPassword }) {
  const user = await User.findById(userId).select('+passwordHash');
  if (!user) {
    throw new AppError('User not found.', 404, 'NOT_FOUND');
  }

  const isMatch = await bcrypt.compare(currentPassword, user.passwordHash);
  if (!isMatch) {
    throw new AppError('Current password is incorrect.', 400, 'INVALID_CURRENT_PASSWORD');
  }

  user.passwordHash = await bcrypt.hash(newPassword, BCRYPT_ROUNDS);
  await user.save();

  // Revoke all existing refresh sessions on password change
  await RefreshSession.updateMany(
    { userId: user._id, revokedAt: null },
    { $set: { revokedAt: new Date() } }
  );
}
