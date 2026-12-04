import test from 'node:test';
import assert from 'node:assert/strict';

process.env.NODE_ENV = 'test';
process.env.JWT_ACCESS_SECRET = 'test_access_secret_for_unit_tests_only_123456';
process.env.JWT_REFRESH_SECRET = 'test_refresh_secret_for_unit_tests_only_123456';
process.env.CLIENT_URL = 'http://localhost:5173';

const {
  generateJti,
  generateOpaqueToken,
  hashToken,
  signAccessToken,
  signRefreshToken,
  timingSafeHashEquals,
  verifyAccessToken,
  verifyRefreshToken,
} = await import('../src/utils/tokens.js');

const { registerSchema, loginSchema } = await import('../src/validators/authValidators.js');
const { updateProfileSchema } = await import('../src/validators/userValidators.js');
const { validateOrigin } = await import('../src/middleware/csrfOrigin.js');
const { requireAuth, requireAdmin } = await import('../src/middleware/auth.js');

test('tokens: access & refresh JWTs sign and verify with separate secrets', () => {
  const fakeUser = { _id: '507f1f77bcf86cd799439011', role: 'member' };
  const jti = generateJti();
  const access = signAccessToken(fakeUser);
  const refresh = signRefreshToken(fakeUser, jti);

  const decodedAccess = verifyAccessToken(access);
  assert.equal(decodedAccess.sub, fakeUser._id);
  assert.equal(decodedAccess.role, 'member');

  const decodedRefresh = verifyRefreshToken(refresh);
  assert.equal(decodedRefresh.sub, fakeUser._id);
  assert.equal(decodedRefresh.jti, jti);

  assert.throws(() => verifyAccessToken(refresh));
  assert.throws(() => verifyRefreshToken(access));
});

test('tokens: hashToken and timingSafeHashEquals work securely', () => {
  const raw = generateOpaqueToken(16);
  const hashedA = hashToken(raw);
  const hashedB = hashToken(raw);
  const hashedOther = hashToken('different');

  assert.equal(hashedA.length, 64);
  assert.equal(timingSafeHashEquals(hashedA, hashedB), true);
  assert.equal(timingSafeHashEquals(hashedA, hashedOther), false);
});

test('validators: registerSchema normalizes email and strips unknown role field', () => {
  const parsed = registerSchema.parse({
    name: '  Alex Mercer  ',
    email: '  Alex.Mercer@Example.COM  ',
    password: 'StrongPassword123!',
    role: 'admin',
  });

  assert.equal(parsed.name, 'Alex Mercer');
  assert.equal(parsed.email, 'alex.mercer@example.com');
  assert.equal('role' in parsed, false);
});

test('validators: loginSchema rejects invalid email and empty password', () => {
  const bad = loginSchema.safeParse({ email: 'not-an-email', password: '' });
  assert.equal(bad.success, false);
});

test('validators: updateProfileSchema ignores sensitive fields', () => {
  const parsed = updateProfileSchema.parse({
    name: 'Updated Name',
    phone: '+91 9876543210',
    role: 'admin',
    isActive: false,
  });
  assert.equal(parsed.name, 'Updated Name');
  assert.equal('role' in parsed, false);
  assert.equal('isActive' in parsed, false);
});

test('csrfOrigin: rejects missing or mismatched Origin on POST and allows matching Origin', () => {
  const mockRes = {};
  let err1 = null;
  validateOrigin(
    { method: 'POST', path: '/auth/login', get: () => undefined },
    mockRes,
    (e) => {
      err1 = e;
    }
  );
  assert.equal(err1?.statusCode, 403);

  let err2 = null;
  validateOrigin(
    { method: 'POST', path: '/auth/login', get: (h) => (h === 'origin' ? 'https://evil.test' : undefined) },
    mockRes,
    (e) => {
      err2 = e;
    }
  );
  assert.equal(err2?.statusCode, 403);

  let err3 = null;
  validateOrigin(
    { method: 'POST', path: '/auth/login', get: (h) => (h === 'origin' ? 'http://localhost:5173' : undefined) },
    mockRes,
    (e) => {
      err3 = e;
    }
  );
  assert.equal(err3, undefined);
});

test('auth middleware: requireAuth rejects missing cookie and requireAdmin rejects member', async () => {
  let errUnauth = null;
  await requireAuth({ cookies: {} }, {}, (e) => {
    errUnauth = e;
  });
  assert.equal(errUnauth?.statusCode, 401);

  let errForbidden = null;
  requireAdmin({ user: { role: 'member' } }, {}, (e) => {
    errForbidden = e;
  });
  assert.equal(errForbidden?.statusCode, 403);

  let errAdmin = null;
  requireAdmin({ user: { role: 'admin' } }, {}, (e) => {
    errAdmin = e;
  });
  assert.equal(errAdmin, undefined);
});
