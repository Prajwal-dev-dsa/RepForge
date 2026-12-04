import axios from 'axios';

const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL;

if (!configuredBaseUrl && import.meta.env.DEV) {
  console.error(
    '[api] VITE_API_BASE_URL is not configured in client/.env. Falling back to /api/v1.'
  );
}

const baseURL = (configuredBaseUrl || '/api/v1').replace(/\/+$/, '');

const api = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

const refreshClient = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

let refreshPromise = null;

const SKIP_REFRESH_PATHS = [
  '/auth/login',
  '/auth/register',
  '/auth/refresh',
  '/auth/logout',
  '/auth/forgot-password',
  '/auth/reset-password',
];

function normalizeError(error) {
  return {
    status: error.response?.status ?? 0,
    message:
      error.response?.data?.message ||
      error.message ||
      'An unexpected error occurred.',
    code: error.response?.data?.code || 'REQUEST_ERROR',
    errors: error.response?.data?.errors || [],
  };
}

api.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;
    const requestUrl = originalRequest?.url || '';

    const shouldAttemptRefresh =
      status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !SKIP_REFRESH_PATHS.some((path) => requestUrl.includes(path));

    if (shouldAttemptRefresh) {
      originalRequest._retry = true;
      try {
        if (!refreshPromise) {
          refreshPromise = refreshClient.post('/auth/refresh').finally(() => {
            refreshPromise = null;
          });
        }
        await refreshPromise;
        return api(originalRequest);
      } catch (refreshError) {
        return Promise.reject(normalizeError(refreshError));
      }
    }

    return Promise.reject(normalizeError(error));
  }
);

export default api;
