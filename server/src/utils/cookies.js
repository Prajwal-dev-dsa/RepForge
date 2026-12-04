import env from '../config/env.js';

export const ACCESS_COOKIE_NAME = 'rf_access_token';
export const REFRESH_COOKIE_NAME = 'rf_refresh_token';

const ACCESS_COOKIE_PATH = '/api/v1';
const REFRESH_COOKIE_PATH = '/api/v1/auth';

function baseCookieOptions(path) {
  return {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: env.cookieSameSite,
    path,
    ...(env.cookieDomain ? { domain: env.cookieDomain } : {}),
  };
}

export function setAuthCookies(res, { accessToken, refreshToken }) {
  res.cookie(ACCESS_COOKIE_NAME, accessToken, {
    ...baseCookieOptions(ACCESS_COOKIE_PATH),
    maxAge: 15 * 60 * 1000,
  });

  res.cookie(REFRESH_COOKIE_NAME, refreshToken, {
    ...baseCookieOptions(REFRESH_COOKIE_PATH),
    maxAge: env.refreshTokenTtlDays * 24 * 60 * 60 * 1000,
  });
}

export function clearAuthCookies(res) {
  res.clearCookie(ACCESS_COOKIE_NAME, baseCookieOptions(ACCESS_COOKIE_PATH));
  res.clearCookie(REFRESH_COOKIE_NAME, baseCookieOptions(REFRESH_COOKIE_PATH));
}
