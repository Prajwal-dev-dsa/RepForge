# RepForge — Gym & Fitness Membership Platform

RepForge is a production-quality MERN stack gym membership platform featuring a public marketing website, member self-service dashboard, Razorpay Standard Checkout with server-side verification, and a protected admin operations portal.

## Tech Stack

- **Frontend:** React.js (Vite), JavaScript, Tailwind CSS v3, React Router, Axios
- **Backend:** Node.js, Express.js, JavaScript (ES Modules)
- **Database:** MongoDB Atlas, Mongoose (with multi-document transactions)
- **Authentication:** JWT Access & Rotating Refresh Tokens, bcrypt, HttpOnly Cookies, Origin CSRF validation
- **Payments:** Razorpay Standard Checkout (Test Mode) + server-side signature & payment-capture verification

## Setup & Installation

1. **Install all dependencies:**
   ```bash
   npm run install:all
   ```

2. **Configure `server/.env`:**
   Copy `.env.example` to `server/.env` and ensure these required variables are set:
   - `MONGODB_URI`
   - `JWT_ACCESS_SECRET` & `JWT_REFRESH_SECRET`
   - `RAZORPAY_KEY_ID` & `RAZORPAY_KEY_SECRET` (Test Mode keys `rzp_test_...`)
   - Optional: `RAZORPAY_WEBHOOK_SECRET` (only required if enabling `POST /api/v1/webhooks/razorpay`)

3. **Seed Membership Plans & Bootstrap Admin:**
   ```bash
   npm run seed:plans --prefix server
   npm run seed:admin --prefix server
   ```

4. **Run in development mode:**
   ```bash
   npm run dev
   ```

## Membership Lifecycle & Renewal Rules

- **First / Post-Expiry Purchase:** Starts immediately on verified payment capture.
- **Early Renewal:** Starts at the latest valid active/scheduled membership's `expiresAt` (`scheduled` status), preserving all remaining paid days.
- **Date Arithmetic:** Calendar-month arithmetic in `Asia/Kolkata` with end-of-month clamping (e.g., 31 Jan + 1 month → 28 Feb / 29 Feb in leap years). `startAt` is inclusive and `expiresAt` is exclusive.

## Key API Endpoints

- **Health:** `GET /api/v1/health`
- **Auth:** `POST /api/v1/auth/{register,login,refresh,logout,logout-all,forgot-password,reset-password}`, `GET /api/v1/auth/me`
- **Plans:** `GET /api/v1/plans`, `GET /api/v1/plans/:planId`
- **Payments:** `POST /api/v1/payments/orders`, `POST /api/v1/payments/verify`, `GET /api/v1/payments/orders/:orderId/status`, `GET /api/v1/payments/history`
- **Memberships:** `GET /api/v1/memberships/me`
- **Webhooks (Optional):** `POST /api/v1/webhooks/razorpay` (raw-body HMAC verification)
- **Admin:** `GET /api/v1/admin/{overview,members,members/:userId,plans,payments}`, `POST /api/v1/admin/plans`, `PATCH /api/v1/admin/plans/:planId{,/status}`

## Deployment

See [DEPLOYMENT.md](file:///c:/Users/Win11/Projects/RepForge/DEPLOYMENT.md) for complete step-by-step instructions to deploy the backend on **Render** and the frontend on **Vercel**, configure MongoDB Atlas network access, and cut over to Razorpay Live Mode when ready.

- **GitHub Repository:** https://github.com/Prajwal-dev-dsa/RepForge.git

## Verification Commands

```bash
npm run check --prefix server   # Backend syntax check
npm test --prefix server        # Backend unit & security tests (16 tests)
npm run lint                    # Frontend ESLint
npm run build                   # Frontend production build
```
