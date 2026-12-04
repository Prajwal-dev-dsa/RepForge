import { sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import {
  clearAuthCookies,
  REFRESH_COOKIE_NAME,
  setAuthCookies,
} from '../utils/cookies.js';
import * as authService from '../services/authService.js';

function extractMetadata(req) {
  return {
    userAgent: req.get('user-agent') || null,
    ipAddress: req.ip || null,
  };
}

export const register = asyncHandler(async (req, res) => {
  const { user, accessToken, refreshToken } = await authService.registerMember(
    req.body,
    extractMetadata(req)
  );
  setAuthCookies(res, { accessToken, refreshToken });

  return sendSuccess(res, {
    statusCode: 201,
    message: 'Account registered successfully.',
    data: { user },
  });
});

export const login = asyncHandler(async (req, res) => {
  const { user, accessToken, refreshToken } = await authService.loginUser(
    req.body,
    extractMetadata(req)
  );
  setAuthCookies(res, { accessToken, refreshToken });

  return sendSuccess(res, {
    message: 'Signed in successfully.',
    data: { user },
  });
});

export const refresh = asyncHandler(async (req, res) => {
  const rawRefreshToken = req.cookies?.[REFRESH_COOKIE_NAME];
  try {
    const { user, accessToken, refreshToken } = await authService.rotateRefreshSession(
      rawRefreshToken,
      extractMetadata(req)
    );
    setAuthCookies(res, { accessToken, refreshToken });

    return sendSuccess(res, {
      message: 'Session refreshed.',
      data: { user },
    });
  } catch (error) {
    clearAuthCookies(res);
    throw error;
  }
});

export const logout = asyncHandler(async (req, res) => {
  const rawRefreshToken = req.cookies?.[REFRESH_COOKIE_NAME];
  await authService.logoutSession(rawRefreshToken);
  clearAuthCookies(res);

  return sendSuccess(res, {
    message: 'Logged out successfully.',
    data: null,
  });
});

export const logoutAll = asyncHandler(async (req, res) => {
  await authService.logoutAllUserSessions(req.user._id);
  clearAuthCookies(res);

  return sendSuccess(res, {
    message: 'All sessions have been revoked.',
    data: null,
  });
});

export const getMe = asyncHandler(async (req, res) => {
  return sendSuccess(res, {
    message: 'Current user fetched.',
    data: { user: req.user.toSafeJSON() },
  });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  await authService.requestPasswordReset(req.body.email);

  return sendSuccess(res, {
    message: 'If an account matches that email, a password reset link has been sent.',
    data: null,
  });
});

export const resetPassword = asyncHandler(async (req, res) => {
  await authService.resetPasswordWithToken(req.body);
  clearAuthCookies(res);

  return sendSuccess(res, {
    message: 'Password reset successful. Please sign in with your new password.',
    data: null,
  });
});
