# RepForge — Implementation Plan

This roadmap divides the complete development of RepForge into **five structured batches**, aligned with `prd.md` and the Google Stitch designs in `design/stitch_repforge_fitness_membership_platform/`.

---

## Batch 1: Project Setup & Architecture ✅ (Completed)
**Goal:** Establish a clean, modular monorepo with separated React + Vite + Tailwind frontend and Node.js + Express backend, environment templates, and project tracking.

### Scope
- Inspect `prd.md` and all 20 Stitch design screens + `DESIGN.md`.
- Initialize root monorepo scripts (`package.json`), `.gitignore`, `.env.example`, and `README.md`.
- Initialize `client/` with React, Vite, Tailwind CSS v3 (`@tailwindcss/forms`), React Router, and Axios.
- Preserve Stitch design tokens (colors, Space Grotesk & Inter typography, spacing, border radii) in `client/tailwind.config.js`.
- Initialize `server/` with Express, ES Modules, Helmet, CORS, cookie-parser, Mongoose connection helper, centralized error handler, and `/api/v1/health` endpoint.
- Verify dependency installation, frontend build, lint, and server syntax checks.

---

## Batch 2: Complete Frontend ✅ (Completed)
**Goal:** Build the complete, responsive, accessible UI matching all Stitch screens, connected to clean service layers and ready for backend integration.

### Scope
- **Shared Design System & Components (`client/src/components/`):**
  - Brand logo/wordmark, Public Navbar + Mobile Drawer, Public Footer.
  - Member Dashboard Sidebar & Admin Sidebar (collapsible/responsive).
  - Primary, Secondary, and Destructive buttons, form inputs, status badges, stat cards, data tables + mobile card views, pagination, modals/confirmation dialogs, toast notifications, loading skeletons, empty/error states.
- **Public Website (`client/src/pages/public/`):**
  - Home, About Us, Fitness Programs + Program Detail template, Membership Plans, Contact Us, Legal Policies (Privacy, Terms, Membership, Refund & Cancellation).
- **Auth Pages (`client/src/pages/auth/`):**
  - Login, Register / Sign Up, Forgot Password, Reset Password.
  - Preserve selected plan intent through auth redirects.
- **Member Application (`client/src/pages/member/`):**
  - Checkout / Order Summary, Payment Result (Success, Failed, Pending), Member Dashboard Overview, My Membership & History, Payment History & Transaction Detail, My Profile & Change Password.
- **Admin Application (`client/src/pages/admin/`):**
  - Admin Overview, Members List & Member Detail, Membership Plan Management (List, Create/Edit), Transactions List & Detail/Reconciliation.
- **Routing & Guards (`client/src/routes/`):**
  - Public routes, Protected Member routes, Protected Admin routes, Not Found (404) & Forbidden (403) states.

---

## Batch 3: Complete Backend & Authentication ✅ (Completed)
**Goal:** Implement MongoDB Atlas schemas, secure JWT + bcrypt authentication, role-based authorization, and all non-payment REST APIs.

### Scope
- **Mongoose Models & Indexes (`server/src/models/`):**
  - `User`, `MembershipPlan`, `Payment`, `Membership`, `WebhookEvent`, `PasswordResetToken`, `ContactMessage`, `AuditLog`.
- **Database Seeding (`server/src/scripts/`):**
  - Idempotent seed script for initial plans (1, 6, 12 months in paise) and controlled initial admin provisioning.
- **Authentication & Security (`server/src/controllers/authController.js`, `middleware/auth.js`):**
  - Register (`user` role enforced), Login (generic errors, rate-limited), Logout, Refresh/Session persistence via HttpOnly cookies, `/auth/me`, Forgot/Reset Password, Profile update (`PATCH /users/me`), Change Password.
  - Role-based middleware (`requireAuth`, `requireAdmin`) returning 401/403 appropriately.
- **Public & Admin APIs:**
  - `GET /plans`, `GET /plans/:planId`, `POST /contact` (rate-limited & validated).
  - Member dashboard/profile/history read endpoints.
  - Admin endpoints: Overview metrics, Members search/filter/pagination/detail, Plans CRUD + activate/deactivate + audit logging.

---

## Batch 4: Membership & Razorpay Payment Integration ✅ (Implemented & Verified)
**Goal:** Implement end-to-end Razorpay Standard Checkout, server-side signature verification, raw-body webhook processing, idempotency, and membership lifecycle rules.

### Scope
- **Razorpay Service (`server/src/services/razorpayService.js`):**
  - `POST /api/v1/payments/orders`: Authenticate member, load active plan from MongoDB, compute amount in paise server-side, create Razorpay order, persist internal `Payment` record.
  - `POST /api/v1/payments/verify`: Verify Razorpay checkout signature using `crypto.timingSafeEqual`, validate order/amount/currency/user ownership.
  - `POST /api/v1/webhooks/razorpay`: Mount `express.raw()` for signature verification against `RAZORPAY_WEBHOOK_SECRET`, store `WebhookEvent` for idempotency.
  - `GET /api/v1/payments/:paymentId/status`: Owner-only payment status reconciliation.
- **Membership Lifecycle (`server/src/services/membershipService.js`):**
  - Idempotent payment-to-membership activation (`paymentId` unique index).
  - Calendar-month arithmetic with end-of-month clamping (`Asia/Kolkata` display, UTC storage).
  - Renewal queueing: if active membership exists, schedule new term at current `endAt`.
- **Frontend Checkout Integration (`client/src/features/payments/`):**
  - Load Razorpay Checkout script, open modal with server order, handle callback to `/payments/verify`, render Processing/Success/Failed states.

---

## Batch 5: Integration, Testing, Security & Deployment Preparation ✅ (Completed)
**Goal:** Verify all user journeys end-to-end, harden security, run automated tests, and prepare production deployment documentation.

### Scope
- **Automated Testing:**
  - Unit tests: calendar-month date math, INR/paise formatting, signature verification helpers, idempotency logic.
  - API integration tests: auth flows, RBAC (401/403), ownership checks, plan price integrity, payment verification & duplicate webhook handling.
- **Security & QA Audit:**
  - Verify rate limiting, Helmet/CSP headers for Razorpay, CORS allowlist, input validation, no secret leakage.
  - Responsive verification across mobile (320–430px), tablet (768px), and desktop (1280px+) viewports.
- **Deployment Preparation:**
  - Production build verification, `.env.example` audit, deployment & rollback checklist in `README.md`.
