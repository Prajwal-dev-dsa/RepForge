import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';

process.env.NODE_ENV = 'test';

const { addCalendarMonthsKolkata, isMembershipValidAt } = await import(
  '../src/utils/membershipDates.js'
);
const { computeNextMembershipWindow } = await import('../src/services/membershipService.js');
const { verifyCheckoutSignature, verifyWebhookSignature } = await import(
  '../src/services/razorpayService.js'
);
const { createOrderSchema, verifyPaymentSchema } = await import(
  '../src/validators/paymentValidators.js'
);
const { createPlanSchema } = await import('../src/validators/planValidators.js');

test('membershipDates: 31 Jan + 1 month clamps to 28 Feb (non-leap) in Asia/Kolkata', () => {
  // 2026-01-31 10:00:00 IST = 2026-01-31T04:30:00.000Z
  const start = new Date('2026-01-31T04:30:00.000Z');
  const expiry = addCalendarMonthsKolkata(start, 1);
  assert.equal(expiry.toISOString(), '2026-02-28T04:30:00.000Z');
});

test('membershipDates: 31 Jan + 1 month clamps to 29 Feb in leap year (2024)', () => {
  const start = new Date('2024-01-31T04:30:00.000Z');
  const expiry = addCalendarMonthsKolkata(start, 1);
  assert.equal(expiry.toISOString(), '2024-02-29T04:30:00.000Z');
});

test('membershipDates: 31 Jan + 6 months -> 31 July in Asia/Kolkata', () => {
  const start = new Date('2026-01-31T04:30:00.000Z');
  const expiry = addCalendarMonthsKolkata(start, 6);
  assert.equal(expiry.toISOString(), '2026-07-31T04:30:00.000Z');
});

test('membershipDates: startAt is inclusive and expiresAt is exclusive', () => {
  const start = new Date('2026-05-01T00:00:00.000Z');
  const expires = new Date('2026-06-01T00:00:00.000Z');

  assert.equal(isMembershipValidAt(start, expires, start), true);
  assert.equal(isMembershipValidAt(start, expires, new Date('2026-05-15T12:00:00.000Z')), true);
  assert.equal(isMembershipValidAt(start, expires, expires), false);
});

test('membershipService: computeNextMembershipWindow handles first, early, post-expiry, and sequential renewals', () => {
  const now = new Date('2026-05-10T04:30:00.000Z');

  // First purchase
  const first = computeNextMembershipWindow({
    latestValidExpiresAt: null,
    durationMonths: 6,
    now,
  });
  assert.equal(first.status, 'active');
  assert.equal(first.startAt.toISOString(), now.toISOString());
  assert.equal(first.expiresAt.toISOString(), '2026-11-10T04:30:00.000Z');

  // Early renewal before 30 June expiry
  const june30 = new Date('2026-06-30T04:30:00.000Z');
  const early = computeNextMembershipWindow({
    latestValidExpiresAt: june30,
    durationMonths: 6,
    now,
  });
  assert.equal(early.status, 'scheduled');
  assert.equal(early.startAt.toISOString(), june30.toISOString());
  assert.equal(early.expiresAt.toISOString(), '2026-12-30T04:30:00.000Z');

  // Sequential second renewal appends after 30 Dec
  const sequential = computeNextMembershipWindow({
    latestValidExpiresAt: early.expiresAt,
    durationMonths: 1,
    now,
  });
  assert.equal(sequential.status, 'scheduled');
  assert.equal(sequential.startAt.toISOString(), early.expiresAt.toISOString());
  assert.equal(sequential.expiresAt.toISOString(), '2027-01-30T04:30:00.000Z');

  // Post-expiry purchase starts immediately
  const expiredDate = new Date('2026-04-01T04:30:00.000Z');
  const postExpiry = computeNextMembershipWindow({
    latestValidExpiresAt: expiredDate,
    durationMonths: 1,
    now,
  });
  assert.equal(postExpiry.status, 'active');
  assert.equal(postExpiry.startAt.toISOString(), now.toISOString());
});

test('razorpayService: checkout HMAC SHA-256 signature verification', () => {
  const secret = 'rzp_test_secret_fixture_12345';
  const orderId = 'order_Test123';
  const paymentId = 'pay_Test456';
  const validSig = crypto
    .createHmac('sha256', secret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  assert.equal(
    verifyCheckoutSignature({
      razorpayOrderId: orderId,
      razorpayPaymentId: paymentId,
      razorpaySignature: validSig,
      secret,
    }),
    true
  );

  // Tampered signature or different length
  assert.equal(
    verifyCheckoutSignature({
      razorpayOrderId: orderId,
      razorpayPaymentId: paymentId,
      razorpaySignature: 'invalid_short',
      secret,
    }),
    false
  );

  // Wrong order ID
  assert.equal(
    verifyCheckoutSignature({
      razorpayOrderId: 'order_Other999',
      razorpayPaymentId: paymentId,
      razorpaySignature: validSig,
      secret,
    }),
    false
  );
});

test('razorpayService: webhook raw-body signature verification', () => {
  const webhookSecret = 'whsec_test_fixture_999';
  const rawBuffer = Buffer.from(JSON.stringify({ event: 'payment.captured', id: 'evt_1' }), 'utf8');
  const validSig = crypto.createHmac('sha256', webhookSecret).update(rawBuffer).digest('hex');

  assert.equal(
    verifyWebhookSignature({ rawBodyBuffer: rawBuffer, signature: validSig, webhookSecret }),
    true
  );
  assert.equal(
    verifyWebhookSignature({ rawBodyBuffer: rawBuffer, signature: 'bad_sig', webhookSecret }),
    false
  );
  assert.equal(
    verifyWebhookSignature({ rawBodyBuffer: 'not-a-buffer', signature: validSig, webhookSecret }),
    false
  );
});

test('validators: createOrderSchema strips client-supplied amount/price fields', () => {
  const parsed = createOrderSchema.parse({
    planId: 'plan-6-months',
    idempotencyKey: 'idem_key_12345678',
    amountPaise: 100,
    price: 1,
  });
  assert.equal('amountPaise' in parsed, false);
  assert.equal('price' in parsed, false);
});

test('validators: verifyPaymentSchema and createPlanSchema validate inputs', () => {
  const badVerify = verifyPaymentSchema.safeParse({ razorpay_order_id: '' });
  assert.equal(badVerify.success, false);

  const badPlan = createPlanSchema.safeParse({
    name: 'Test',
    slug: 'test',
    durationMonths: 3, // only 1, 6, 12 allowed
    pricePaise: 50000,
  });
  assert.equal(badPlan.success, false);
});
