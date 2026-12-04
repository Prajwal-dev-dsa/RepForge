import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

process.env.NODE_ENV = 'test';
process.env.JWT_ACCESS_SECRET = 'test_access_secret_for_integration_123456';
process.env.JWT_REFRESH_SECRET = 'test_refresh_secret_for_integration_123456';
process.env.CLIENT_URL = 'http://localhost:5173';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const { default: app } = await import('../src/app.js');
const { signAccessToken } = await import('../src/utils/tokens.js');
const { setAuthCookies, clearAuthCookies, ACCESS_COOKIE_NAME, REFRESH_COOKIE_NAME } =
  await import('../src/utils/cookies.js');

let server;
let baseUrl;

test.before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      baseUrl = `http://127.0.0.1:${port}/api/v1`;
      resolve();
    });
  });
});

test.after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('API: GET /health returns 200 and accurate structure', async () => {
  const res = await fetch(`${baseUrl}/health`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.success, true);
  assert.equal(body.data.status, 'ok');
  assert.equal(typeof body.data.database, 'string');
});

test('API: Protected endpoints reject unauthenticated requests with 401 and include no-store cache headers', async () => {
  const endpoints = [
    { method: 'GET', path: '/auth/me' },
    { method: 'GET', path: '/users/me' },
    { method: 'GET', path: '/memberships/me' },
    { method: 'GET', path: '/payments/history' },
    { method: 'GET', path: '/admin/overview' },
    { method: 'GET', path: '/admin/members' },
    { method: 'GET', path: '/admin/plans' },
    { method: 'GET', path: '/admin/payments' },
  ];

  for (const ep of endpoints) {
    const res = await fetch(`${baseUrl}${ep.path}`, { method: ep.method });
    assert.equal(res.status, 401, `Expected 401 for ${ep.method} ${ep.path}`);
    assert.match(res.headers.get('cache-control') || '', /no-store/);
  }
});

test('API: POST /auth/refresh without refresh cookie returns 401 Refresh token is missing', async () => {
  const res = await fetch(`${baseUrl}/auth/refresh`, {
    method: 'POST',
    headers: { Origin: 'http://localhost:5173' },
  });
  assert.equal(res.status, 401);
  assert.match(res.headers.get('cache-control') || '', /no-store/);
  const body = await res.json();
  assert.equal(body.message, 'Refresh token is missing.');
});

test('API: State-changing requests without trusted Origin are rejected with 403 ORIGIN_FORBIDDEN', async () => {
  const res = await fetch(`${baseUrl}/payments/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ planId: 'plan-1', idempotencyKey: 'idem_12345678' }),
  });
  assert.equal(res.status, 403);
  const body = await res.json();
  assert.equal(body.code, 'ORIGIN_FORBIDDEN');
});

test('API: State-changing requests from evil Origin are rejected with 403 ORIGIN_FORBIDDEN', async () => {
  const res = await fetch(`${baseUrl}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Origin: 'https://evil-attacker.example',
    },
    body: JSON.stringify({ email: 'a@b.com', password: 'Password123!' }),
  });
  assert.equal(res.status, 403);
  const body = await res.json();
  assert.equal(body.code, 'ORIGIN_FORBIDDEN');
});

test('API: Validation rejects malformed registration payload before DB lookup', async () => {
  const res = await fetch(`${baseUrl}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Origin: 'http://localhost:5173',
    },
    body: JSON.stringify({ name: 'A', email: 'bad-email', password: '123' }),
  });
  assert.equal(res.status, 400);
  const body = await res.json();
  assert.equal(body.code, 'VALIDATION_ERROR');
  assert.equal(Array.isArray(body.errors), true);
  assert.ok(body.errors.length >= 2);
});

test('API: Unknown routes return 404 NOT_FOUND JSON without stack trace', async () => {
  const res = await fetch(`${baseUrl}/non-existent-route`);
  assert.equal(res.status, 404);
  const body = await res.json();
  assert.equal(body.success, false);
  assert.equal(body.code, 'NOT_FOUND');
  assert.equal('stack' in body, false);
});

test('API: Webhook route returns 503 WEBHOOK_DISABLED when RAZORPAY_WEBHOOK_SECRET is unset', async () => {
  const res = await fetch(`${baseUrl}/webhooks/razorpay`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-razorpay-signature': 'dummy_sig',
    },
    body: JSON.stringify({ event: 'payment.captured' }),
  });
  assert.equal(res.status, 503);
  const body = await res.json();
  assert.equal(body.code, 'WEBHOOK_DISABLED');
});

test('API: Tampered access token is rejected with 401', async () => {
  const token = signAccessToken({ _id: '507f1f77bcf86cd799439011', role: 'member' });
  const tampered = `${token.slice(0, -4)}xxxx`;

  const res = await fetch(`${baseUrl}/auth/me`, {
    headers: {
      Cookie: `rf_access_token=${tampered}`,
    },
  });
  assert.equal(res.status, 401);
});

test('Cookies: setAuthCookies and clearAuthCookies use matching paths and HttpOnly/SameSite flags', () => {
  const setCalls = [];
  const clearCalls = [];
  const mockRes = {
    cookie: (name, value, opts) => setCalls.push({ name, value, opts }),
    clearCookie: (name, opts) => clearCalls.push({ name, opts }),
  };

  setAuthCookies(mockRes, { accessToken: 'acc', refreshToken: 'ref' });
  clearAuthCookies(mockRes);

  const accessSet = setCalls.find((c) => c.name === ACCESS_COOKIE_NAME);
  const refreshSet = setCalls.find((c) => c.name === REFRESH_COOKIE_NAME);
  const accessClear = clearCalls.find((c) => c.name === ACCESS_COOKIE_NAME);
  const refreshClear = clearCalls.find((c) => c.name === REFRESH_COOKIE_NAME);

  assert.equal(accessSet.opts.httpOnly, true);
  assert.equal(accessSet.opts.path, '/api/v1');
  assert.equal(refreshSet.opts.httpOnly, true);
  assert.equal(refreshSet.opts.path, '/api/v1/auth');
  assert.equal(refreshSet.opts.sameSite, 'lax');
  assert.equal('domain' in refreshSet.opts, false);

  assert.equal(accessClear.opts.path, accessSet.opts.path);
  assert.equal(refreshClear.opts.path, refreshSet.opts.path);
});

test('Vercel config: client/vercel.json places /api/:path* proxy rewrite before SPA fallback', () => {
  const vercelPath = path.resolve(__dirname, '../../client/vercel.json');
  const config = JSON.parse(fs.readFileSync(vercelPath, 'utf8'));

  assert.equal(Array.isArray(config.rewrites), true);
  assert.equal(config.rewrites.length >= 2, true);
  assert.equal(config.rewrites[0].source, '/api/:path*');
  assert.equal(config.rewrites[0].destination, 'https://repforge-avl8.onrender.com/api/:path*');
  assert.equal(config.rewrites[1].source, '/(.*)');
  assert.equal(config.rewrites[1].destination, '/index.html');
});
