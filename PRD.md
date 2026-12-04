# RepForge — Product Requirements Document (PRD)

> **Document status:** Draft for implementation  
> **Version:** 1.0  
> **Last updated:** 4 December 2026  
> **Product:** RepForge — Gym & Fitness Membership Platform  
> **Primary market:** India  
> **Currency:** INR (₹)  
> **Timezone for business presentation:** Asia/Kolkata  
> **Primary build tools:** Google Stitch (UI/UX), Google Antigravity (AI coding agent)  

---

## 1. Executive Summary

RepForge is a responsive web platform for a single gym/fitness club. It allows visitors to discover the gym, compare membership plans, create an account, purchase a membership through Razorpay, and manage their membership and payment history through a self-service dashboard. Administrators can manage members, membership plans, and payment records through a protected admin dashboard.

The platform will be built using the MERN stack:

- **Frontend:** React.js with Vite
- **Backend:** Node.js and Express.js
- **Database:** MongoDB Atlas with Mongoose
- **Authentication:** Secure password hashing and JWT-based authentication
- **Payments:** Razorpay Standard Checkout and server-side payment verification
- **UI design:** Google Stitch
- **Implementation assistance:** Google Antigravity
- **Version control:** Git and GitHub

The product must be designed as a real application, not just a static marketing website. All important user journeys must connect to real backend functionality. Payment success must never be inferred from a frontend redirect alone; membership activation must happen only after trusted server-side verification.

## 2. Product Vision

Make gym membership discovery and management simple, transparent, and reliable. RepForge should present a premium fitness brand while providing a straightforward digital experience for members and an efficient operational interface for gym administrators.

### 2.1 Brand direction

- **Brand:** RepForge
- **Tagline:** “Build Strength. Become Unstoppable.”
- **Personality:** Premium, confident, athletic, modern, welcoming, and results-oriented.
- **Visual direction:** Premium fitness editorial photography combined with clean product UI.
- **Primary palette:** Charcoal black `#15191A`, electric lime `#C7F36B`, off-white `#F4F4EF`.
- **Supporting palette:** Dark surface `#1D2323`, card surface `#252C2B`, muted text `#A5ADA8`, border `#353D3B`.
- **Typography direction:** Space Grotesk, Inter, or Manrope; use a consistent licensed/available font configuration.

The brand name, domain, and trademark availability have not been verified. Before public launch, confirm legal availability and secure the desired domain.

## 3. Goals and Success Metrics

### 3.1 Product goals

1. Let a visitor understand the gym offering and available memberships without needing staff assistance.
2. Let a visitor register and sign in securely.
3. Let an authenticated user purchase a one-time membership using Razorpay.
4. Activate memberships only after server-side payment verification.
5. Give members a clear view of current membership status, start date, expiry date, and transaction history.
6. Let administrators manage membership plans, view users, and reconcile payments.
7. Deliver a consistent, accessible, responsive experience across desktop, tablet, and mobile.

### 3.2 Suggested success metrics

These are product analytics targets to review after launch, not guaranteed outcomes.

- Visitor-to-membership-page click-through rate.
- Membership-page-to-checkout conversion rate.
- Successful payment rate.
- Percentage of successful payments that activate a membership correctly.
- Number of payment/membership reconciliation exceptions.
- Signup completion rate.
- Member self-service usage (dashboard and payment-history visits).
- Admin time required to find a member or transaction.
- Mobile page performance and form completion rate.

### 3.3 Non-goals for the initial release

Unless separately approved, the first release will not include:

- Multiple gym branches or a multi-gym marketplace.
- Automatic recurring billing or Razorpay subscriptions.
- Class schedules, trainer booking, or appointment management.
- Workout plans, diet plans, calorie tracking, or wearable integrations.
- QR-based gym entry or biometric access control.
- Native Android/iOS applications.
- Referral campaigns, coupons, gift cards, or loyalty points.
- Automated accounting, payroll, or GST filing.
- A public review system.

These may be considered in later phases.

## 4. Assumptions and Decisions to Confirm

The implementation should be configurable so that unresolved business values can be changed without rewriting application logic.

| Item | Initial assumption | Confirmation needed |
|---|---|---|
| Business model | One gym / one brand | Confirm single location or whether branches are expected |
| Brand | RepForge | Confirm name, domain, and trademark availability |
| Plans | 1, 6, and 12 months | Confirm final names and durations |
| Example prices | ₹499, ₹2,499, ₹4,499 | Gym owner must approve final prices |
| Payment type | One-time payment per membership | Confirm no recurring autopay in MVP |
| Currency | INR | Confirm all prices are INR |
| Payment gateway | Razorpay | Razorpay account and production activation required |
| Membership start | Begins after payment is verified | Confirm whether a future start date is ever required |
| Renewal | New term begins after current active term ends | Confirm renewal policy |
| Tax | Tax configuration not yet specified | Confirm whether displayed prices include applicable taxes and how invoices should show them |
| Refunds | Admin-reviewed/manual process initially | Define refund eligibility, window, and workflow before launch |
| Contact details | Placeholder content | Supply real address, phone, email, and opening hours |
| Content | Placeholder gym statistics and testimonials | Replace with approved, truthful business content |
| Email provider | Not selected | Choose SMTP or transactional email provider for verification/reset emails |
| Hosting | Not selected | Choose frontend, backend, and production database hosting |

**Important pricing note:** The example prices are initial design values only. Store plan prices in the database and load them from the backend. Never hard-code authoritative prices in the frontend.

## 5. Users, Roles, and Permissions

### 5.1 Guest / Visitor

A person who has not signed in.

Can:
- View public pages and gym information.
- View active membership plans and prices.
- Register or sign in.
- Submit the public contact form.

Cannot:
- View private member information.
- View payment history.
- Create a verified payment order for another user's account.
- Access admin pages or APIs.

### 5.2 Member / User

A registered account with the `user` role.

Can:
- Sign in and sign out.
- View and update permitted profile information.
- View current membership and membership history.
- Purchase an active membership plan.
- View own payment history and transaction details.
- Retry an eligible failed payment by starting a new checkout/order.
- Renew or extend membership according to the configured renewal rule.

Cannot:
- Change their own role.
- Change a payment's verified status.
- Activate or extend a membership directly.
- Read another member's data.
- Access admin-only endpoints.

### 5.3 Admin

A trusted account with the `admin` role.

Can:
- View admin dashboard metrics.
- Search, filter, and view members.
- View member membership history.
- Create, edit, activate, and deactivate membership plans.
- View payments and transaction details.
- Review payment/membership exceptions.
- Update approved operational settings exposed in the admin UI.

Admin access must not be granted through public signup. The first admin must be created through a secure seed/CLI process or a controlled administrative provisioning process. Never expose an endpoint that lets a user promote themselves to admin.

### 5.4 Permission matrix

| Capability | Guest | Member | Admin |
|---|:---:|:---:|:---:|
| View public pages/plans | Yes | Yes | Yes |
| Register/login | Yes | Yes | Yes |
| View own profile | No | Yes | Yes |
| Update own profile | No | Yes | Yes |
| Purchase a membership | No | Yes | Optional/test only |
| View own payments | No | Yes | Yes |
| View all members | No | No | Yes |
| Manage plans | No | No | Yes |
| View all transactions | No | No | Yes |
| Change user roles | No | No | Controlled admin-only operation |

## 6. Information Architecture and Page Inventory

### 6.1 Public website

1. Home
2. About Us
3. Fitness Programs
4. Program Detail (reusable template)
5. Membership Plans
6. Contact Us
7. Privacy Policy
8. Terms and Conditions
9. Membership Policy
10. Refund and Cancellation Policy
11. Login
12. Register / Sign Up
13. Forgot Password
14. Reset Password

### 6.2 Member application

15. Checkout / Order Summary
16. Payment Result — Success
17. Payment Result — Failed
18. Payment Result — Pending / Processing
19. Member Dashboard / Overview
20. My Membership
21. Membership History
22. Payment History
23. Payment / Transaction Detail
24. My Profile
25. Change Password
26. Settings (only include settings that have a defined behavior)

### 6.3 Admin application

27. Admin Overview
28. Members List
29. Member Detail
30. Membership Plan Management
31. Create/Edit Membership Plan
32. Transactions List
33. Transaction Detail
34. Payment Exception / Reconciliation view (may be a section within Transactions for MVP)
35. Admin Settings (only settings that are implemented)

### 6.4 Shared states and overlays

- Mobile navigation drawer.
- Dashboard sidebar collapsed/expanded.
- Confirmation dialog.
- Toast notifications.
- Form validation messages.
- Loading skeletons.
- Empty states.
- Error states.
- Unauthorized / forbidden state.
- Not found page.
- Maintenance / server error state.

## 7. Detailed Functional Requirements

Each requirement has an ID so it can be referenced in development tasks and testing.

### 7.1 Public website and discovery

**FR-PUB-01 — Homepage**
- Display RepForge branding, primary tagline, clear primary CTA, and gym imagery.
- Explain the gym's value proposition and facilities.
- Show program highlights, membership preview, FAQs/testimonials if approved, and footer.
- Primary CTA must navigate to Membership Plans.
- All statistics, reviews, and claims must be configurable content and must not be presented as factual until supplied/verified by the business.

**FR-PUB-02 — About page**
- Display gym story, mission, training philosophy, facilities, and CTA.
- Content must be editable through a documented content configuration or future CMS; do not invent factual claims.

**FR-PUB-03 — Programs**
- Display configurable program categories such as Strength Training, Weight Loss, Muscle Building, Functional Fitness, Cardio, and Personal Training.
- Each program card links to a program detail template.
- Avoid making medical claims or guaranteeing fitness outcomes.

**FR-PUB-04 — Membership listing**
- Load active plans from the backend.
- Display name, duration, price, currency, benefits, and any configured highlight label.
- Display an understandable empty/error state if plans cannot be loaded.
- Never rely on a frontend price as the amount to charge.

**FR-PUB-05 — Contact page/form**
- Collect name, email, subject, and message.
- Validate inputs on client and server.
- Apply rate limiting and spam mitigation.
- Store submissions or deliver them to the configured contact channel; the chosen behavior must be implemented, not simulated.
- Display submission success only after the backend confirms receipt.

**FR-PUB-06 — Legal pages**
- Provide Privacy Policy, Terms and Conditions, Membership Policy, and Refund/Cancellation Policy pages.
- Legal content must be reviewed and supplied/approved by the business before production launch.
- Placeholder text must be clearly marked during development and must not be represented as legal advice or final policy.

### 7.2 Authentication and account management

**FR-AUTH-01 — Registration**
- Collect full name, email, password, and password confirmation.
- Normalize email (trim and lowercase) and enforce uniqueness.
- Validate password policy on both client and server.
- Hash passwords using bcrypt or an equivalent approved password-hashing algorithm; never store plaintext passwords.
- Set role to `user` server-side. Ignore/reject any role supplied by the client.
- Return a safe user representation without password hashes or secrets.

**FR-AUTH-02 — Login**
- Authenticate using normalized email and password.
- Use a generic error message for invalid credentials to avoid revealing whether an email exists.
- Rate-limit login attempts.
- Create the authenticated session using the approved secure cookie/token strategy.

**FR-AUTH-03 — Logout**
- Invalidate/revoke the refresh session where applicable and clear authentication cookies.
- A logged-out user must no longer be able to call protected APIs with the revoked session.

**FR-AUTH-04 — Authentication persistence**
- Prefer short-lived access tokens in HttpOnly cookies with refresh-token rotation/revocation, or another security-reviewed session strategy.
- Do not store long-lived authentication tokens in localStorage.
- Use HTTPS in production, secure cookie settings, appropriate SameSite policy, CSRF protection for cookie-authenticated state-changing requests, and strict CORS allowlists.
- The exact cookie/token strategy must be documented in the implementation README before coding is considered complete.

**FR-AUTH-05 — Forgot/reset password**
- User can request a reset link using their email.
- Always return a generic response that does not disclose whether the email exists.
- Generate a cryptographically secure, single-use, time-limited token; store only a hash of the token.
- Send the reset URL through the configured email provider.
- On successful reset, invalidate existing sessions as appropriate.
- Do not claim an email was sent if no email provider is configured. Development may log a reset link only in a clearly non-production environment.

**FR-AUTH-06 — Profile**
- Member can view and update permitted profile fields such as name and phone number.
- Email changes, if enabled, must require re-verification.
- A user cannot update their role, account status, payment records, or membership status through profile APIs.

**FR-AUTH-07 — Password change**
- Require current password and validate the new password.
- Hash the new password.
- Revoke other sessions or refresh tokens according to the security policy.

### 7.3 Membership plans and membership lifecycle

**FR-MEM-01 — Plans in database**
- Membership plans are stored in MongoDB, not hard-coded as the authoritative source in React.
- Each plan includes name, slug, duration in months, amount in paise, currency, benefits, active flag, display order, optional highlight label, and timestamps.
- Only active plans are purchasable.

**FR-MEM-02 — Plan administration**
- Admin can create, edit, activate, and deactivate plans.
- Amount must be a positive integer in the smallest currency unit (paise for INR).
- Duration must be a positive integer number of months.
- Plan changes apply to new purchases only. Existing payment and membership records retain a snapshot of the plan name, duration, and amount at purchase time.
- A plan with historical purchases must be deactivated rather than destructively deleted.

**FR-MEM-03 — Purchase eligibility**
- Only authenticated members can start checkout.
- Backend validates the plan ID and reads current price/duration from MongoDB.
- Backend rejects missing, inactive, malformed, or unavailable plans.
- Client-supplied amount, duration, or membership status must be ignored.

**FR-MEM-04 — Membership activation**
- Membership is created/activated only after trusted server-side payment verification.
- A frontend success redirect or client-side callback alone is not proof of payment.
- Membership record must reference the user, plan snapshot, corresponding verified payment, start date, end date, and status.

**FR-MEM-05 — Membership dates**
- Store timestamps in UTC. Display dates in the configured business timezone (Asia/Kolkata initially).
- Use calendar-month arithmetic for 1-, 6-, and 12-month durations, with a documented end-of-month rule (if the target month does not contain the start day, clamp to the target month's last day).
- Treat `startAt` as inclusive and `endAt` as exclusive for status calculations. A membership is active when `now >= startAt && now < endAt`.
- The UI may show a human-friendly expiry date, but backend status calculations must use timestamps consistently.

**FR-MEM-06 — Renewal rule**
- If no active membership exists, a verified purchase starts at the configured activation time after successful verification.
- If the user has an active membership, a new verified membership is queued to start at the existing membership's `endAt` (no overlap and no loss of remaining time).
- If a membership has already expired, a new membership starts after verification.
- This is the proposed MVP business rule and must be confirmed by the gym before production launch.
- Handle multiple simultaneous successful purchases safely so membership periods are not overwritten or duplicated incorrectly.

**FR-MEM-07 — Membership status**
- Supported statuses: `scheduled`, `active`, `expired`, and (only if business policy requires it) `cancelled`.
- Status should be derived/reconciled from trusted dates and records; do not trust a status value sent by the browser.
- An upcoming renewal must not appear as the user's currently active membership until its start time.

**FR-MEM-08 — Membership history**
- Member can view all own memberships, including plan name, duration, start date, end date, and status.
- Provide clear empty states for users who have never purchased a membership.

### 7.4 Razorpay payments

**FR-PAY-01 — Create order on server**
- Frontend requests checkout for a selected plan.
- Backend authenticates the user, loads the active plan from MongoDB, calculates the amount in paise, and creates a Razorpay Order using secret credentials stored only on the server.
- Persist an internal payment record with user, plan snapshot, expected amount/currency, Razorpay order ID, and pending status.
- Return only the required public checkout fields (for example Razorpay order ID, amount, currency, and public key ID).
- Never expose Razorpay secret key to the browser.

**FR-PAY-02 — Checkout**
- Use Razorpay Standard Checkout rather than building a fake card form.
- Display order summary and one-time payment disclosure before checkout.
- Support the payment methods enabled for the merchant's Razorpay account.
- Prevent accidental duplicate submissions while an order request is in progress.

**FR-PAY-03 — Client callback handling**
- On checkout callback, send the order ID, payment ID, and signature to the backend for verification.
- Do not activate membership in frontend code.
- Show a processing/pending state while the backend verifies the result.

**FR-PAY-04 — Signature verification**
- Backend verifies the Razorpay payment signature using the secret key and the prescribed Razorpay verification method.
- Compare the payment/order details to the stored internal order: correct user, order ID, expected amount, and currency.
- Use timing-safe comparison where appropriate.
- Reject malformed, mismatched, or invalid signatures.

**FR-PAY-05 — Webhook verification**
- Implement a Razorpay webhook endpoint.
- Verify the webhook signature using the exact raw request body and webhook secret.
- Configure the Express raw-body handling only for the webhook route as required; do not parse and re-serialize the body before signature verification.
- Store webhook event IDs or equivalent idempotency identifiers to prevent duplicate processing.
- Process relevant success/failure events and reconcile payment state with Razorpay as needed.

**FR-PAY-06 — Idempotency and duplicate handling**
- Repeated checkout callbacks or webhook deliveries must not create duplicate memberships or duplicate revenue entries.
- Use atomic conditional updates/transactions where supported and unique indexes on relevant provider identifiers.
- A payment can produce at most one membership activation.
- Handle webhook-before-client-callback and client-callback-before-webhook orderings safely.

**FR-PAY-07 — Payment statuses**
- Internal payment statuses should include at least `created`, `pending`, `authorized` (if applicable), `captured`/`paid`, `failed`, and `refunded` (when refunds are implemented).
- Define a single canonical success state for membership activation (captured/verified paid state).
- A payment that is merely authorized or pending must not activate membership unless the configured Razorpay flow and server verification explicitly establish capture/success.

**FR-PAY-08 — Payment failure and retry**
- Failed attempts remain in payment history with their status.
- Retrying should create a new Razorpay order/payment attempt linked to the same purchase intent or a new attempt record; do not mutate a failed payment into a successful one without verification.
- User must be able to return to plans/dashboard from the failure screen.

**FR-PAY-09 — Payment status reconciliation**
- Provide a backend endpoint for the logged-in user to retrieve the status of their own payment/order.
- Use Razorpay's server-side APIs/webhooks as the trusted source when a status is uncertain.
- Do not let a user query another user's order by guessing an ID.

**FR-PAY-10 — Refund handling**
- MVP may record refunds after an admin-reviewed/manual refund through Razorpay Dashboard.
- If a refund is initiated externally, reconcile the refund/payment status through webhook or a controlled admin workflow.
- Do not automatically reinstate, cancel, or shorten a membership unless the refund policy explicitly defines the behavior.
- Full in-app refund initiation can be a later phase.

### 7.5 Member dashboard and self-service

**FR-DASH-01 — Dashboard overview**
- Show greeting and account name.
- Show current membership or a no-membership empty state.
- Display plan, status, start date, expiry date, and remaining time.
- Show recent payment activity and quick actions.
- Avoid showing stale membership status; fetch current data from backend.

**FR-DASH-02 — Membership page**
- Show current, scheduled, and historical membership records.
- Clearly distinguish scheduled renewal from active membership.
- Provide a link to available plans for renewal/purchase.

**FR-DASH-03 — Payment history**
- Show only the authenticated member's payment records.
- Columns/cards: transaction/reference ID, plan snapshot, amount, date, payment status, and detail action.
- Include pagination and optional status/date filters.
- Provide mobile-friendly cards rather than squeezing wide tables onto mobile screens.

**FR-DASH-04 — Transaction detail**
- Display safe transaction details and receipt/reference identifiers.
- Never expose secret gateway credentials, internal webhook secrets, or another member's payment data.

**FR-DASH-05 — Profile**
- Show and update permitted profile information.
- Handle save success and validation/server errors.

### 7.6 Admin application

**FR-ADM-01 — Admin protection**
- All admin frontend routes and backend APIs require authenticated `admin` role.
- Backend authorization is mandatory even if the UI hides admin links.
- Return 401 for unauthenticated requests and 403 for authenticated non-admin users.

**FR-ADM-02 — Overview metrics**
- Show total registered members, currently active memberships, expired memberships, and captured revenue for a clearly defined period.
- Show recent members and recent transactions.
- Define revenue as successfully captured/paid transactions minus refunds, with date range and currency clearly presented.
- Do not count pending, failed, or merely authorized payments as revenue.

**FR-ADM-03 — Member management**
- Search by name/email and filter by membership status/plan.
- Paginate results server-side.
- Member detail should show profile basics, memberships, and payment history.
- Do not display password hashes, reset tokens, or sensitive authentication fields.

**FR-ADM-04 — Plan management**
- Admin can create/edit/activate/deactivate plans.
- Validate price, duration, and required fields on backend.
- Confirm destructive-looking actions and prefer deactivation over deletion.

**FR-ADM-05 — Transaction management**
- Search/filter/paginate transactions.
- Show internal payment ID, provider order/payment IDs, member, plan snapshot, amount, currency, date, and status.
- Provide a clear view of mismatched or unreconciled payments.
- Admin cannot manually mark a payment paid simply by editing a status field. Any correction must be backed by provider verification and audited.

**FR-ADM-06 — Audit trail**
- Record sensitive admin actions such as plan price changes, plan deactivation, and any payment reconciliation action.
- Store actor, action, target, timestamp, and safe before/after values.

## 8. Key User Journeys

### 8.1 New visitor purchases a membership

1. Visitor lands on Home.
2. Visitor explores gym facilities/programs.
3. Visitor opens Membership Plans.
4. Visitor selects a plan.
5. If unauthenticated, visitor is asked to register or log in; selected plan is retained through the auth flow.
6. Backend validates the selected plan and creates a Razorpay order.
7. Checkout summary is shown and Razorpay Standard Checkout opens.
8. User completes or abandons payment.
9. Frontend sends callback details to backend; webhook may also arrive independently.
10. Backend verifies payment and processes it idempotently.
11. Membership is activated or scheduled according to the renewal rule.
12. User sees payment result and can open the dashboard.

### 8.2 Existing member renews early

1. Member signs in and opens Dashboard/My Membership.
2. Member selects a new plan.
3. Backend creates a new order using current plan data.
4. Member pays through Razorpay.
5. Backend verifies the payment.
6. New membership starts at the current active membership's end date.
7. Dashboard shows the current active membership and upcoming scheduled renewal separately.

### 8.3 Existing member purchases after expiry

1. Member signs in.
2. Dashboard displays Expired status and Explore/Renew Plans CTA.
3. Member selects a plan and pays.
4. Backend verifies payment.
5. New membership begins after successful verification.
6. Dashboard refreshes with the new active membership.

### 8.4 Failed or uncertain payment

1. User starts checkout.
2. Payment fails, is abandoned, or remains pending.
3. No membership is activated from an unverified client redirect.
4. User sees Failed or Processing/Pending state based on server status.
5. User can check status or start a new payment attempt when allowed.
6. If webhook/provider status later confirms capture, backend reconciles payment and creates the membership exactly once.

### 8.5 Admin manages a plan

1. Admin signs in.
2. Admin opens Membership Plans.
3. Admin creates or edits plan details.
4. Backend validates and stores changes.
5. New plan/pricing is reflected in public plan listing.
6. Existing payment/membership snapshots remain unchanged.
7. Sensitive action is written to audit log.

### 8.6 Admin checks a transaction

1. Admin opens Transactions.
2. Admin searches by internal ID, provider order ID, provider payment ID, user, or status.
3. Admin views transaction details and reconciliation status.
4. Any manual operational action requires provider evidence and an audit record.

## 9. Business Rules

1. A registered member has exactly one account identity per normalized email address.
2. Public registration always creates a `user` role.
3. Only active membership plans can be purchased.
4. Backend database values determine price and duration.
5. All monetary values are stored as integer paise; display values are formatted as INR.
6. One-time membership payment is the MVP payment model; no automatic recurring charges.
7. Payment verification must succeed before a membership is activated or scheduled.
8. A verified payment can activate no more than one membership.
9. A member can have historical memberships and may have one current active membership plus one or more future scheduled renewals if the purchase policy permits it. If the business wants to restrict queued renewals, enforce that explicitly.
10. Early renewal starts after the existing membership end date under the proposed rule.
11. Plan price/duration changes affect future purchases only.
12. Deactivated plans remain visible in historical records but cannot be purchased.
13. Payment and membership records must remain linked for reconciliation.
14. Admin revenue metrics count captured payments, net of recorded refunds.
15. Admin and member data access is enforced on the server, not only in the UI.
16. Every payment state transition must be auditable and idempotent.

## 10. Data Model (MongoDB / Mongoose)

The following is the recommended logical schema. Exact Mongoose field syntax may be refined during implementation, but relationships, constraints, and indexes must be preserved.

### 10.1 `users`

| Field | Type | Rules |
|---|---|---|
| `_id` | ObjectId | Primary identifier |
| `name` | String | Required, trimmed, length-limited |
| `email` | String | Required, normalized lowercase, unique index |
| `passwordHash` | String | Required; never returned by APIs |
| `phone` | String | Optional; validated when provided |
| `role` | String enum | `user` or `admin`; default `user` |
| `isActive` | Boolean | Default true; account access control |
| `emailVerifiedAt` | Date/null | Optional until verification is implemented |
| `createdAt` / `updatedAt` | Date | Timestamps |

Indexes: unique `{ email: 1 }`.

### 10.2 `membershipPlans`

| Field | Type | Rules |
|---|---|---|
| `_id` | ObjectId | Primary identifier |
| `name` | String | Required |
| `slug` | String | Required, unique |
| `durationMonths` | Number | Positive integer |
| `pricePaise` | Number | Positive safe integer |
| `currency` | String | Default `INR` |
| `description` | String | Optional |
| `benefits` | String[] | Configurable list |
| `highlightLabel` | String/null | Example: `Most Popular` |
| `displayOrder` | Number | Used for listing order |
| `isActive` | Boolean | Default true |
| `createdAt` / `updatedAt` | Date | Timestamps |

Indexes: unique `{ slug: 1 }`, plus `{ isActive: 1, displayOrder: 1 }`.

### 10.3 `payments`

A payment record represents a payment attempt/order and its provider reconciliation lifecycle.

| Field | Type | Rules |
|---|---|---|
| `_id` | ObjectId | Internal payment ID |
| `userId` | ObjectId | Ref `users`, required |
| `planId` | ObjectId | Ref `membershipPlans` where available |
| `planSnapshot` | Object | Name, durationMonths, pricePaise, currency at purchase time |
| `amountPaise` | Number | Expected amount in paise |
| `currency` | String | `INR` initially |
| `status` | String enum | `created`, `pending`, `authorized`, `captured`, `failed`, `refunded` |
| `razorpayOrderId` | String | Provider order ID; unique sparse index |
| `razorpayPaymentId` | String/null | Provider payment ID; unique sparse index when present |
| `razorpaySignatureVerifiedAt` | Date/null | Verification evidence timestamp |
| `failureCode` / `failureDescription` | String/null | Sanitized provider/error data |
| `paidAt` | Date/null | Set only on verified captured payment |
| `idempotencyKey` | String/null | Prevent duplicate internal order creation where used |
| `createdAt` / `updatedAt` | Date | Timestamps |

Indexes: `{ userId: 1, createdAt: -1 }`, unique sparse `{ razorpayOrderId: 1 }`, unique sparse `{ razorpayPaymentId: 1 }`, `{ status: 1, createdAt: -1 }`.

Do not store card numbers, CVV, UPI PINs, or other payment credentials.

### 10.4 `memberships`

| Field | Type | Rules |
|---|---|---|
| `_id` | ObjectId | Primary identifier |
| `userId` | ObjectId | Ref `users`, required |
| `paymentId` | ObjectId | Ref `payments`, required; unique to prevent duplicate activation |
| `planId` | ObjectId | Ref `membershipPlans` where available |
| `planSnapshot` | Object | Name, durationMonths, pricePaise, currency |
| `startAt` | Date | Inclusive start timestamp |
| `endAt` | Date | Exclusive end timestamp |
| `status` | String enum | `scheduled`, `active`, `expired`, optional `cancelled` |
| `createdAt` / `updatedAt` | Date | Timestamps |

Indexes: `{ userId: 1, startAt: -1 }`, `{ userId: 1, status: 1 }`, unique `{ paymentId: 1 }`.

### 10.5 `webhookEvents`

| Field | Type | Rules |
|---|---|---|
| `_id` | ObjectId | Primary identifier |
| `provider` | String | `razorpay` initially |
| `eventId` | String | Provider event identifier / idempotency key |
| `eventType` | String | Event type |
| `processedAt` | Date/null | Null until processing completes |
| `processingStatus` | String enum | `received`, `processed`, `failed`, `ignored` |
| `safePayload` | Mixed/Object | Store only safe fields needed for audit; avoid unnecessary sensitive data |
| `createdAt` | Date | Timestamp |

Indexes: unique `{ provider: 1, eventId: 1 }`.

### 10.6 `passwordResetTokens` (if reset flow included)

- `userId` reference.
- `tokenHash` (never plaintext token).
- `expiresAt`.
- `usedAt`.
- TTL index on expiry where suitable.

### 10.7 `contactMessages`

- `name`, `email`, `subject`, `message`.
- `status` such as `new`, `reviewed`, `closed`.
- `createdAt`, `updatedAt`.
- Apply retention and spam controls.

### 10.8 `auditLogs`

- `actorUserId`.
- `action`.
- `targetType`, `targetId`.
- Safe `before` / `after` snapshots where appropriate.
- `createdAt`.

### 10.9 Database consistency

- Use unique indexes for email, provider order/payment IDs, webhook event IDs, and membership payment IDs.
- Use MongoDB transactions when the Atlas deployment tier/configuration supports them; otherwise design atomic, idempotent update sequences with clear recovery behavior.
- Do not rely on frontend state as database truth.
- Preserve payment and membership history; avoid destructive deletion of financial records.

## 11. API Requirements (REST)

Base path: `/api/v1`.

All requests and responses use JSON except the Razorpay webhook endpoint, which must preserve the raw body for signature verification.

### 11.1 Authentication

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/auth/register` | Public | Create member account |
| POST | `/auth/login` | Public | Authenticate |
| POST | `/auth/logout` | Authenticated | Revoke session and clear cookie |
| GET | `/auth/me` | Authenticated | Return current safe user |
| POST | `/auth/forgot-password` | Public | Request reset email |
| POST | `/auth/reset-password` | Public with valid token | Reset password |
| POST | `/auth/refresh` | Refresh session | Rotate/refresh access session if implemented |

### 11.2 Public content and plans

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/plans` | Public | List active membership plans |
| GET | `/plans/:planId` | Public | Get an active plan |
| GET | `/content/programs` | Public | List program content if backend-managed |
| POST | `/contact` | Public, rate-limited | Submit contact message |

### 11.3 Member profile and dashboard

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/users/me` | Member | Get own profile |
| PATCH | `/users/me` | Member | Update permitted profile fields |
| PATCH | `/users/me/password` | Member | Change password |
| GET | `/dashboard/summary` | Member | Dashboard summary |
| GET | `/memberships/me` | Member | Current and scheduled membership |
| GET | `/memberships/me/history` | Member | Membership history, paginated |
| GET | `/payments/me` | Member | Own payment history, paginated/filterable |
| GET | `/payments/me/:paymentId` | Member | Own payment detail |

### 11.4 Checkout and payment

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/payments/orders` | Member | Create Razorpay order from plan ID |
| POST | `/payments/verify` | Member | Verify checkout callback signature and reconcile payment |
| GET | `/payments/:paymentId/status` | Member, owner only | Get own payment status |
| POST | `/webhooks/razorpay` | Provider signature | Receive and verify Razorpay webhooks |

### 11.5 Admin

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/admin/overview` | Admin | Dashboard metrics |
| GET | `/admin/members` | Admin | Search/filter/paginate members |
| GET | `/admin/members/:userId` | Admin | Member detail |
| GET | `/admin/plans` | Admin | List all plans including inactive |
| POST | `/admin/plans` | Admin | Create plan |
| PATCH | `/admin/plans/:planId` | Admin | Edit plan |
| PATCH | `/admin/plans/:planId/status` | Admin | Activate/deactivate plan |
| GET | `/admin/payments` | Admin | Search/filter/paginate payments |
| GET | `/admin/payments/:paymentId` | Admin | Payment detail/reconciliation |
| GET | `/admin/audit-logs` | Admin | View permitted audit history |

### 11.6 API conventions

- Use consistent success/error response shapes.
- Validate request body, params, and query parameters on the server.
- Use appropriate HTTP status codes.
- Enforce ownership checks for member resources.
- Use server-side pagination for lists.
- Never return password hashes, raw tokens, API secrets, or webhook secrets.
- Do not reveal stack traces or internal provider secrets in production responses.
- Add request IDs and structured logs for troubleshooting.

Suggested success shape:

```json
{
  "success": true,
  "message": "Request completed",
  "data": {}
}
```

Suggested error shape:

```json
{
  "success": false,
  "message": "A user-safe error message",
  "code": "VALIDATION_ERROR",
  "errors": []
}
```

## 12. Frontend Requirements and Design System

### 12.1 Technology and structure

- React.js with Vite.
- React Router for routing.
- Tailwind CSS for styling, with shared design tokens.
- Reusable components and layouts.
- Centralized API client with credentials and error handling.
- Use a server-state/data-fetching strategy consistently (for example TanStack Query or a documented lightweight alternative).
- Use form validation consistently (for example React Hook Form with Zod or an equivalent approach).
- Avoid putting all pages and business logic into one component.

### 12.2 Shared components

- Brand logo/wordmark.
- Public navbar and mobile menu.
- Public footer.
- Member dashboard sidebar/navigation.
- Admin sidebar/navigation.
- Primary, secondary, and destructive buttons.
- Text input, email input, password input, select, textarea, checkbox.
- Membership pricing card.
- Membership status badge.
- Statistics card.
- Data table and mobile data card.
- Pagination controls.
- Modal and confirmation dialog.
- Toast notification.
- Loading skeleton.
- Empty state and error state.
- Payment status panel.

### 12.3 Interaction states

Every interactive element must have meaningful states where applicable:

- Default, hover, focus, active, disabled, and loading for buttons.
- Default, focus, invalid, disabled, and helper/error text for fields.
- Active, inactive, scheduled, expired, and failed status styles.
- Table loading, empty, error, populated, and paginated states.
- Checkout loading, payment pending, payment success, and payment failure states.

### 12.4 Responsive breakpoints

Use a mobile-first approach. Define and document the exact breakpoint tokens in the codebase. At minimum verify:

- Small mobile: approximately 320–375 px wide.
- Common mobile: approximately 390–430 px wide.
- Tablet: approximately 768 px wide.
- Desktop: approximately 1280 px wide.
- Wide desktop: approximately 1440 px and above.

Do not simply scale down desktop tables. Replace them with mobile cards or a deliberate mobile layout.

### 12.5 Accessibility

- Use semantic HTML landmarks and heading order.
- All form controls must have visible labels or accessible names.
- All interactive controls must be keyboard accessible.
- Focus indicators must be visible.
- Images must have meaningful alt text when informative; decorative images should use empty alt text.
- Do not rely on color alone to communicate payment or membership status.
- Respect reduced-motion preferences.
- Maintain suitable text/background contrast.
- Dialogs must manage focus and support keyboard dismissal where appropriate.

## 13. Backend Architecture and Engineering Standards

### 13.1 Recommended project layout

A monorepo with separate frontend and backend applications is recommended:

```text
repforge/
├── client/
│   ├── public/
│   └── src/
│       ├── app/
│       ├── assets/
│       ├── components/
│       ├── features/
│       │   ├── auth/
│       │   ├── memberships/
│       │   ├── payments/
│       │   ├── dashboard/
│       │   └── admin/
│       ├── hooks/
│       ├── layouts/
│       ├── lib/
│       ├── pages/
│       ├── routes/
│       ├── services/
│       └── styles/
├── server/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── services/
│       ├── utils/
│       ├── validators/
│       ├── jobs/
│       └── app.js
├── docs/
├── .gitignore
├── README.md
└── PRD.md
```

Use JavaScript ES modules consistently unless the project owner explicitly chooses TypeScript before implementation. Keep business logic in services, request handling in controllers, and route definitions in route modules.

### 13.2 Backend standards

- Separate routes, controllers, services, models, middleware, configuration, and validators.
- Centralize error handling.
- Validate inputs before business logic.
- Use async error handling consistently.
- Use structured logs; do not log passwords, tokens, secrets, or sensitive payment data.
- Keep secrets in environment variables or a production secret manager.
- Keep provider-specific payment logic behind a payment service layer.
- Make webhook processing independently testable.

### 13.3 Environment variables

Provide `.env.example` with placeholder values only. At minimum:

```env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173
SERVER_URL=http://localhost:5000
MONGODB_URI=
JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=
COOKIE_DOMAIN=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_WEBHOOK_SECRET=
EMAIL_HOST=
EMAIL_PORT=
EMAIL_USER=
EMAIL_PASSWORD=
EMAIL_FROM=
```

Only include variables for features actually implemented. Vite-exposed environment variables must never contain private secrets. The Razorpay public Key ID may be sent to the checkout frontend when required; the Razorpay Key Secret and webhook secret must remain server-only.

## 14. Security, Privacy, and Compliance Requirements

1. Enforce HTTPS in production.
2. Hash passwords using bcrypt with a suitable work factor; never store plaintext passwords.
3. Use secure, HttpOnly, appropriately SameSite cookies if cookie-based JWT/session authentication is selected.
4. Add CSRF mitigation for cookie-authenticated state-changing routes.
5. Restrict CORS to the known frontend origin(s); do not use permissive wildcard CORS with credentials.
6. Rate-limit login, registration, password reset, contact submission, and payment-order creation endpoints.
7. Validate and sanitize untrusted input; use Mongoose schema validation and request schemas.
8. Protect against NoSQL injection, XSS, CSRF, brute force, and mass assignment.
9. Apply security headers (for example Helmet) and a sensible Content Security Policy compatible with Razorpay Checkout.
10. Use authorization checks on every private resource and enforce ownership at the service/API layer.
11. Prevent user-controlled mass assignment of `role`, payment status, membership status, amount, and provider IDs.
12. Keep database credentials and gateway secrets out of source control and browser bundles.
13. Verify Razorpay checkout signatures and webhook signatures on the server.
14. Make webhook processing idempotent and persist enough safe audit information to investigate failures.
15. Avoid storing card data, CVV, UPI PIN, or other payment credentials.
16. Minimize personal data collection and define retention/deletion practices.
17. Provide privacy and terms pages reviewed by the business/legal advisor before launch.
18. Use generic authentication/reset responses where appropriate to avoid account enumeration.
19. Log security-sensitive events without logging secrets or full sensitive payloads.
20. Create a tested backup and restore approach for production MongoDB data.

## 15. Non-Functional Requirements

### 15.1 Performance

- Optimize image formats and sizes; lazy-load below-the-fold imagery.
- Avoid loading large admin-only bundles on public pages.
- Use pagination for admin/member tables.
- Use appropriate MongoDB indexes for common queries.
- Avoid repeated database calls where data can be safely reused.
- Define a performance budget before public launch and test on mobile networks.

### 15.2 Reliability

- Payment webhook failures must be retry-safe.
- A failed notification must not lose payment confirmation data.
- Payment and membership state must be recoverable/reconcilable.
- Use graceful error states when Atlas, Razorpay, or email services are unavailable.
- Do not show false payment success or false membership activation.

### 15.3 Scalability and maintainability

- Keep the application modular and feature-oriented.
- Keep payment provider integration isolated behind services.
- Use environment-based configuration for development, staging, and production.
- Use database indexes and paginated queries.
- Document setup, scripts, architecture, and deployment.

### 15.4 Browser support

Support current stable versions of Chrome, Edge, Firefox, and Safari, with special attention to mobile Chrome and Safari.

### 15.5 Observability

- Structured server logs.
- Request/correlation IDs.
- Error monitoring in production (provider to be selected).
- Payment reconciliation visibility for admins.
- Health endpoint for application readiness, without exposing secrets.

## 16. Error Handling and Edge Cases

The implementation must explicitly handle these cases:

### Authentication
- Duplicate email registration.
- Invalid email/password.
- Expired or revoked session.
- Inactive account.
- Expired, used, or malformed reset token.
- User tries to call admin API.

### Memberships
- Plan is deactivated between page load and checkout request.
- Plan price changes between page load and checkout request.
- User has an active membership and renews early.
- Two successful orders are processed close together.
- Payment is verified but membership creation fails temporarily.
- A scheduled membership reaches its start time.
- Membership end date is in a month with fewer days.
- User has no membership history.

### Payments
- Razorpay order creation fails.
- Checkout is closed by user.
- Payment fails.
- Payment is authorized but not captured.
- Callback arrives before webhook.
- Webhook arrives before callback.
- Webhook is delivered multiple times.
- Invalid webhook signature.
- Callback signature is invalid.
- Amount or currency does not match stored order.
- Razorpay payment succeeds but user closes browser.
- Network fails after payment.
- Provider status is temporarily unavailable.
- Duplicate callback is sent.
- Refund occurs after membership activation.

### Admin and data
- No members/plans/transactions exist.
- Search returns no records.
- Invalid pagination/filter values.
- Admin deactivates a plan with current members.
- Admin attempts to edit immutable financial history.

## 17. Testing and Quality Assurance

### 17.1 Unit tests

Test:
- Password validation/hash verification.
- Email normalization.
- Role/authorization helpers.
- Plan validation.
- Price conversion and INR formatting.
- Calendar-month date calculation and end-of-month handling.
- Membership start/end calculation.
- Payment signature verification helper.
- Webhook signature verification helper.
- Payment-to-membership idempotency logic.

### 17.2 API integration tests

Test:
- Registration, login, logout, and `/auth/me`.
- Duplicate registration rejection.
- User cannot access admin APIs.
- User cannot read another user's membership/payment.
- Admin can manage plans.
- Inactive plan cannot be purchased.
- Payment order amount is taken from database, not client input.
- Invalid payment signature is rejected.
- Correct signature and verified payment activate a membership once.
- Duplicate webhooks do not create duplicate memberships.
- Failed/pending payment does not activate a membership.
- User can only query their own payment status.

### 17.3 Frontend tests

Test:
- Public navigation.
- Signup/login validation.
- Protected routes and role-aware navigation.
- Membership listing and plan selection.
- Checkout loading/error states.
- Success/failure/pending result views.
- Dashboard empty and populated states.
- Membership history and payment-history filters.
- Admin tables and forms.
- Responsive navigation and mobile layouts.

### 17.4 End-to-end tests

At minimum, automate these journeys in a staging/test environment:

1. Register → login → select plan → test checkout → verified payment → dashboard shows membership.
2. Login → buy another plan before expiry → renewal is scheduled after existing membership.
3. Failed payment → no membership activation.
4. Duplicate webhook delivery → only one membership.
5. User A attempts to access User B's payment → request is denied.
6. Member attempts admin route/API → request is denied.
7. Admin edits a plan → public plan price updates for new purchases while historical snapshots remain unchanged.

Use Razorpay test mode and test credentials for staging. Never run real-money tests without explicit business approval.

### 17.5 Manual acceptance checklist

- [ ] All public pages are accessible and responsive.
- [ ] All forms have validation and useful error messages.
- [ ] Users can register, log in, and log out.
- [ ] User passwords are never returned from APIs.
- [ ] Members can only see their own data.
- [ ] Admin APIs reject non-admin users.
- [ ] Plans load from MongoDB.
- [ ] Price is calculated server-side.
- [ ] Razorpay checkout opens with the correct server-created order.
- [ ] Invalid signatures are rejected.
- [ ] Webhook signature is verified using raw body.
- [ ] Duplicate callbacks/webhooks do not duplicate memberships.
- [ ] Pending/failed payments do not activate memberships.
- [ ] Success dashboard data matches verified backend records.
- [ ] Membership dates follow the agreed calendar-month and renewal policies.
- [ ] Admin can manage plans and inspect payments.
- [ ] `.env` and secrets are not committed to Git.
- [ ] Production legal/contact content is approved.

## 18. Analytics and Events

Implement basic privacy-conscious product events if an analytics provider is selected. Do not send passwords, tokens, payment secrets, or unnecessary personal data to analytics.

Suggested events:

- `home_viewed`
- `membership_page_viewed`
- `membership_plan_selected`
- `signup_started`
- `signup_completed`
- `login_completed`
- `checkout_started`
- `razorpay_checkout_opened`
- `payment_verified`
- `payment_failed`
- `membership_activated`
- `membership_scheduled`
- `dashboard_viewed`
- `contact_form_submitted`

Track conversion using internal IDs or anonymous session identifiers where possible. Analytics provider and consent requirements must be decided before production tracking is enabled.

## 19. Content and Asset Requirements

- Use high-quality, appropriately licensed gym photography.
- Prefer real RepForge gym photographs once available.
- Do not use copyrighted brand marks or unlicensed photography.
- All placeholder testimonials, member names, stats, trainer bios, phone numbers, addresses, and opening hours must be clearly marked as sample content.
- Replace placeholders with approved business content before launch.
- Provide accessible alt text for meaningful images.
- Optimize images for responsive delivery and performance.

## 20. Deployment and Environments

### 20.1 Environments

- **Local development:** Local React/Vite frontend and Express backend; MongoDB Atlas development database or local database as agreed; Razorpay test mode.
- **Staging:** Separate staging frontend/backend and staging database; Razorpay test mode; webhook endpoint registered for staging.
- **Production:** Production frontend/backend, production Atlas cluster, production Razorpay keys and webhook secret, HTTPS, monitoring, backups.

Never reuse production secrets in local development or staging.

### 20.2 Deployment requirements

- Configure frontend and backend environment variables separately.
- Configure exact CORS origins and cookie domain settings.
- Configure Razorpay webhook URL and secret for each environment.
- Ensure webhook endpoint is publicly reachable over HTTPS in staging/production.
- Add health/readiness checks.
- Apply database indexes and seed initial plans/admin securely.
- Set up logging/error monitoring and database backups.
- Document rollback and recovery steps.

Hosting provider selection remains open. Candidate providers should be evaluated for Node/Express support, React static hosting, region/latency, secrets management, logs, and cost.

## 21. Phased Implementation Plan

Build incrementally. Do not ask an AI coding agent to generate the entire application in one uncontrolled pass.

### Phase 0 — Product and design foundation

Deliverables:
- Confirm brand and business assumptions.
- Finalize design direction and design tokens.
- Generate public website, authentication, member dashboard, checkout/payment states, and admin designs in Google Stitch.
- Validate desktop, tablet, and mobile layouts.
- Export/reference Stitch designs for implementation.

Exit criteria:
- Core screens approved.
- Shared components and design system are consistent.
- Main user journeys are represented in the prototype.

### Phase 1 — Repository and application setup

Deliverables:
- Git repository and initial commit.
- React/Vite client.
- Express server.
- Environment configuration and `.env.example`.
- Lint/format scripts and basic test setup.
- Health endpoint and MongoDB connection.

Exit criteria:
- Client and server run locally.
- Server connects to MongoDB Atlas using environment variables.
- No secrets are committed.

### Phase 2 — Database models and seed data

Deliverables:
- User, membership plan, payment, membership, webhook event models.
- Required indexes.
- Secure initial admin seed procedure.
- Initial configurable plan seed values.

Exit criteria:
- Models validate correctly.
- Unique indexes are applied.
- Seed can be safely re-run or fails safely without duplicate records.

### Phase 3 — Authentication and authorization

Deliverables:
- Registration, login, logout, current user, protected routes.
- Password hashing.
- Session/token security strategy.
- Role-based admin middleware.
- Profile and password management.
- Forgot/reset password if email provider is configured.

Exit criteria:
- Authentication integration tests pass.
- Member cannot access admin or another member's data.

### Phase 4 — Public website and membership catalog

Deliverables:
- Homepage, About, Programs, Membership, Contact, and legal page layouts.
- Plans API and dynamic membership cards.
- Responsive public navigation and footer.

Exit criteria:
- Website pages are responsive.
- Plans/prices load from backend.
- No authoritative plan price is hard-coded in the frontend.

### Phase 5 — Razorpay checkout and payment verification

Deliverables:
- Server-side order creation.
- Razorpay Standard Checkout frontend integration.
- Callback signature verification.
- Webhook raw-body signature verification.
- Idempotent event processing.
- Payment status endpoint and result screens.

Exit criteria:
- Razorpay test-mode payment can be verified end-to-end.
- Invalid signature, duplicate webhook, failure, pending, and callback/webhook ordering tests pass.
- No membership can be activated from frontend-only state.

### Phase 6 — Membership lifecycle and member dashboard

Deliverables:
- Membership activation and renewal scheduling.
- Membership status calculations.
- Dashboard summary.
- Membership overview/history.
- Payment history and transaction detail.
- Profile screens.

Exit criteria:
- Successful verified payment creates exactly one membership.
- Early renewal follows the approved rule.
- Dashboard is consistent with database records.

### Phase 7 — Admin dashboard

Deliverables:
- Admin overview metrics.
- Member search/filter/detail.
- Plan create/edit/activate/deactivate.
- Transaction search/detail.
- Audit logs for sensitive actions.

Exit criteria:
- All admin routes are protected at the API layer.
- Plan edits do not alter historical transaction snapshots.
- Revenue metrics exclude failed/pending payments.

### Phase 8 — Hardening and QA

Deliverables:
- Unit, API, frontend, and E2E tests.
- Security review.
- Responsive/accessibility review.
- Performance optimization.
- Payment reconciliation tests.
- Production content/legal review.

Exit criteria:
- Critical acceptance checklist passes.
- No known critical/high severity defects remain.

### Phase 9 — Staging, launch, and operations

Deliverables:
- Staging deployment and Razorpay test-mode validation.
- Production deployment.
- Production Razorpay setup and webhook verification.
- Monitoring, backup, and rollback plan.
- Admin operating guide.

Exit criteria:
- Production smoke tests pass.
- A real, approved low-value transaction and refund/reconciliation test is completed only if the business explicitly authorizes it.
- Support and incident ownership are clear.

## 22. Definition of Done

A feature is complete only when:

1. The UI matches the approved RepForge design system and is responsive.
2. Loading, empty, success, and error states are handled.
3. Backend validation and authorization are implemented where needed.
4. Data persists correctly in MongoDB when applicable.
5. Secrets and sensitive fields are protected.
6. Unit/integration tests cover the important behavior.
7. No fake success path or hard-coded production business data remains.
8. The feature is documented enough for another developer to maintain it.
9. The feature has been manually checked in a real browser at desktop and mobile sizes.

## 23. Release Acceptance Criteria

The MVP is ready for launch when all of the following are true:

- Visitors can browse the public RepForge website and see active membership plans.
- New visitors can register and existing members can sign in/out securely.
- Authenticated members can purchase a plan through Razorpay Standard Checkout.
- The server verifies the payment callback and Razorpay webhook signatures.
- Payment events are idempotent and recoverable.
- Only verified successful payments activate or schedule memberships.
- Membership dates and renewal behavior match the business-approved policy.
- Members can view their current/scheduled/historical memberships and payments.
- Admins can manage plans and inspect members and transactions.
- Server-side authorization prevents users from accessing other users' records or admin endpoints.
- Production environment variables, HTTPS, CORS, cookies, logs, backups, and webhook configuration are correct.
- Legal, pricing, tax, refund, and contact information are approved by the business.
- Critical automated and manual tests pass.

## 24. Open Questions Requiring Business Approval

These should be resolved before production launch. Development can proceed using clearly marked configuration placeholders.

1. Are the proposed prices ₹499 / ₹2,499 / ₹4,499 final?
2. Are plan durations exactly 1, 6, and 12 calendar months?
3. Should the 1-month plan be one calendar month or exactly 30 days?
4. Should a member be allowed to queue multiple future memberships?
5. Is early renewal always appended after the current membership expiry?
6. Are taxes included in displayed prices, and what invoice/tax fields are legally required?
7. What is the refund/cancellation policy, and how should refunds affect an activated membership?
8. What are the gym's real address, contact details, operating hours, facilities, and approved photos?
9. Which email provider should send account verification and password-reset messages?
10. Is email verification mandatory before purchasing a membership?
11. Should profile phone number be mandatory?
12. Which hosting providers and deployment regions should be used?
13. Should the admin be able to manually extend/correct a membership? If yes, what approvals and audit rules apply?
14. Is a PDF receipt/invoice required in the MVP?
15. Should the MVP include an online member cancellation request, or should cancellation be handled by staff?

## 25. Instructions for Google Antigravity / AI Coding Agents

Treat this PRD as the product source of truth. Before implementing a phase:

1. Read this entire PRD and the existing repository structure.
2. Identify the phase and acceptance criteria currently being implemented.
3. Inspect the Stitch-exported designs and reuse the approved design tokens/components.
4. Propose a short implementation plan before making broad changes.
5. Implement only the agreed phase; do not silently add unrelated features or dependencies.
6. Never invent real gym details, approved testimonials, legal text, or business policies. Use clearly labelled placeholders.
7. Never hard-code plan prices as the authoritative source; read them from MongoDB through the backend.
8. Never expose server secrets or Razorpay secret credentials to the frontend.
9. Never activate a membership based only on a frontend redirect/callback.
10. Add/update tests for business logic and security-sensitive behavior.
11. Run lint, tests, and build commands after changes; report actual results and unresolved failures honestly.
12. Keep `.env` files out of Git and maintain `.env.example`.
13. Update README/API documentation when setup, routes, environment variables, or architecture change.
14. Do not delete or rewrite unrelated working code without a clear reason.
15. At the end of each phase, report files changed, features completed, tests run, test outcomes, known limitations, and the recommended next phase.

If a requirement is ambiguous, follow the assumptions in Section 4, keep the behavior configurable, and flag the ambiguity rather than inventing a business policy. For payment, authentication, privacy, or membership-date ambiguity, stop and surface the decision before implementing a risky assumption.

---

## Appendix A — Recommended Seed Plans (Development Only)

These are the initial sample values discussed for the design. They must be confirmed by the business before production.

| Name | Duration | Example price | Stored amount |
|---|---:|---:|---:|
| 1 Month | 1 month | ₹499 | 49,900 paise |
| 6 Months | 6 months | ₹2,499 | 249,900 paise |
| 12 Months | 12 months | ₹4,499 | 449,900 paise |

## Appendix B — Suggested Status Labels

### Membership
- `scheduled` — paid and verified, but start date is in the future.
- `active` — current time is within the membership interval.
- `expired` — current time is at or after the end date.
- `cancelled` — only when a formally approved cancellation workflow exists.

### Payment
- `created` — internal record/order creation started.
- `pending` — payment outcome is not yet final.
- `authorized` — provider reports authorization but capture is not yet confirmed.
- `captured` — verified successful payment; eligible for membership activation.
- `failed` — provider reports failure or verification definitively fails.
- `refunded` — refund recorded/verified.

## Appendix C — Important Implementation Principle

**The backend and database are the source of truth.** The browser can request actions and display states, but it cannot decide the amount charged, a payment's final status, a user's role, or whether a membership is active. Those decisions must be made and verified by trusted server-side code.
