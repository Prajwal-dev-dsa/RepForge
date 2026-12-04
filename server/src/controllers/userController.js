import { sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { clearAuthCookies } from '../utils/cookies.js';
import * as userService from '../services/userService.js';

export const getProfile = asyncHandler(async (req, res) => {
  return sendSuccess(res, {
    message: 'Profile retrieved.',
    data: { user: req.user.toSafeJSON() },
  });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const user = await userService.updateOwnProfile(req.user._id, req.body);
  return sendSuccess(res, {
    message: 'Profile updated successfully.',
    data: { user },
  });
});

export const changePassword = asyncHandler(async (req, res) => {
  await userService.changeOwnPassword(req.user._id, req.body);
  clearAuthCookies(res);
  return sendSuccess(res, {
    message: 'Password updated successfully. Please sign in again.',
    data: null,
  });
});
