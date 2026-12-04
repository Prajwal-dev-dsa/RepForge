# RepForge — Deployment Guide (Render + Vercel + MongoDB Atlas)

This guide provides the exact configuration to deploy **RepForge** using:
- **Backend:** Render (Free Web Service)
- **Frontend:** Vercel (Hobby/Free)
- **Database:** MongoDB Atlas
- **Payments:** Razorpay Test Mode (with a separate Live Mode cutover checklist)

---

## 1. Deployment Architecture

```text
Browser (HTTPS)
   │
   ├──► Vercel Static CDN (React + Vite SPA)
   │       VITE_API_BASE_URL=https://<render-service>.onrender.com/api/v1
   │
   └──► Render Web Service (Node.js + Express ESM API)
           CLIENT_URL=https://<vercel-app>.vercel.app
           COOKIE_SAMESITE=none (with Secure + HttpOnly cookies over HTTPS)
           │
           ├──► MongoDB Atlas (Mongoose + Replica Set Transactions)
           └──► Razorpay API (Server-side Order Creation & Payment Verification)
```

> **Cross-Origin Cookie Note:** Because Vercel (`*.vercel.app`) and Render (`*.onrender.com`) are different sites, production cookies must use `NODE_ENV=production` (enables `secure: true`) and `COOKIE_SAMESITE=none`. Express has `app.set('trust proxy', 1)` enabled for Render's TLS proxy.

---

## 2. Prerequisites & Accounts

- GitHub repository: `https://github.com/Prajwal-dev-dsa/RepForge.git`
- [MongoDB Atlas](https://www.mongodb.com/atlas) account with a replica-set cluster (M0 Free Tier supports multi-document transactions).
- [Render](https://render.com) account.
- [Vercel](https://vercel.com) account.
- [Razorpay](https://razorpay.com) account (Test Mode keys `rzp_test_...`).

---

## 3. Local Development Environment

- **`server/.env`** (never commit):
  - `PORT=5000`
  - `CLIENT_URL=http://localhost:5173`
  - `MONGODB_URI=...`
  - `JWT_ACCESS_SECRET=...`
  - `JWT_REFRESH_SECRET=...`
  - `RAZORPAY_KEY_ID=rzp_test_...`
  - `RAZORPAY_KEY_SECRET=...`
- **`client/.env`** (never commit):
  - `VITE_API_BASE_URL=http://localhost:5000/api/v1`

---

## 4. Render Backend Deployment

Reference: [Render Node/Express Docs](https://render.com/docs/deploy-node-express-app)

1. In Render Dashboard, click **New + → Web Service** and connect `https://github.com/Prajwal-dev-dsa/RepForge.git`.
2. Configure these exact settings:

| Setting | Value |
|---|---|
| **Repository** | `Prajwal-dev-dsa/RepForge` |
| **Branch** | `main` |
| **Root Directory** | `server` |
| **Runtime** | `Node` |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |
| **Health Check Path** | `/api/v1/health` |
| **Instance Type** | `Free` |

*(A matching [render.yaml](file:///c:/Users/Win11/Projects/RepForge/render.yaml) blueprint is also included at the repository root.)*

### Render Environment Variables

| Variable | Value / Source | Required |
|---|---|---|
| `NODE_ENV` | `production` | Yes |
| `MONGODB_URI` | Production Atlas URI (use a dedicated production DB name, not `test`) | Yes |
| `JWT_ACCESS_SECRET` | New 64+ char random hex secret | Yes |
| `JWT_REFRESH_SECRET` | Different 64+ char random hex secret | Yes |
| `CLIENT_URL` | `https://<your-vercel-app>.vercel.app` (update after Step 5) | Yes |
| `COOKIE_SAMESITE` | `none` | Yes (for Vercel ↔ Render) |
| `RAZORPAY_KEY_ID` | `rzp_test_...` | Yes |
| `RAZORPAY_KEY_SECRET` | Razorpay Test Key Secret | Yes |
| `RAZORPAY_WEBHOOK_SECRET` | Optional webhook secret | Optional |
| `ACCESS_TOKEN_TTL` | `15m` | Optional |
| `REFRESH_TOKEN_TTL_DAYS` | `7` | Optional |

---

## 5. Vercel Frontend Deployment

Reference: [Vercel Vite Docs](https://vercel.com/docs/frameworks/frontend/vite)

1. In Vercel Dashboard, click **Add New → Project** and import `Prajwal-dev-dsa/RepForge`.
2. Configure these exact settings:

| Setting | Value |
|---|---|
| **Framework Preset** | `Vite` |
| **Root Directory** | `client` |
| **Install Command** | `npm install` |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |

3. [client/vercel.json](file:///c:/Users/Win11/Projects/RepForge/client/vercel.json) is already configured with an SPA rewrite so React Router deep links (`/membership`, `/dashboard`, `/admin`) work on page refresh.

### Vercel Environment Variables

| Variable | Value | Notes |
|---|---|---|
| `VITE_API_BASE_URL` | `https://<your-render-service>.onrender.com/api/v1` | Public build-time variable |

> **Important:** Vite injects `VITE_*` variables at **build time**. Whenever you change `VITE_API_BASE_URL` in Vercel, trigger a **Redeploy** so the new bundle uses it. Never put `MONGODB_URI`, `JWT_*`, or `RAZORPAY_KEY_SECRET` on Vercel.

---

## 6. Connecting Deployed Frontend & Backend URLs

1. Deploy the backend on Render first and copy its URL (e.g., `https://repforge-api.onrender.com`).
2. Set `VITE_API_BASE_URL=https://repforge-api.onrender.com/api/v1` in Vercel and deploy the frontend.
3. Copy your Vercel URL (e.g., `https://repforge.vercel.app`).
4. In Render → **Environment**, set `CLIENT_URL=https://repforge.vercel.app` and redeploy/restart the Render service.

---

## 7. MongoDB Atlas Production Configuration

- Create a dedicated database user with least-privilege `readWrite` access to your production database (avoid using the default `test` database in production).
- In **Atlas → Network Access**, Render Free services use dynamic outbound IPs. If static egress IPs are unavailable on the free plan, you may need `0.0.0.0/0` temporarily for hobby/testing—understand that this opens network reachability to the cluster and requires strong database passwords and TLS; upgrade to static IP allowlisting before commercial production.

---

## 8. Razorpay Test Mode Setup

- Keep `RAZORPAY_KEY_ID` (`rzp_test_...`) and `RAZORPAY_KEY_SECRET` in Render only.
- Seed plans against your production database once by running `npm run seed:plans --prefix server` (pointing `MONGODB_URI` locally during initial setup or via Render Shell).
- Bootstrap your admin account with `npm run seed:admin --prefix server`.

---

## 9. Deployed Smoke-Test Checklist

- [ ] `GET https://<render-url>/api/v1/health` returns `{ success: true, data: { status: "ok", database: "connected" } }`.
- [ ] Public pages (`/`, `/membership`, `/programs`) load plans from MongoDB.
- [ ] Registration, login, page refresh persistence, and logout work.
- [ ] Completing a Razorpay Test Mode payment activates/schedules a membership in MongoDB.
- [ ] Admin login accesses `/admin`, `/admin/plans`, and `/admin/transactions`.

---

## 10. Common Deployment Errors & Fixes

- **403 `ORIGIN_FORBIDDEN` or CORS error:** Ensure `CLIENT_URL` on Render matches your exact Vercel URL (`https://...` with no trailing slash).
- **401 on refresh after login:** Verify `NODE_ENV=production` and `COOKIE_SAMESITE=none` on Render so cookies are sent cross-origin over HTTPS.
- **404 on direct URL refresh in Vercel:** Confirm Root Directory in Vercel is `client` so `client/vercel.json` is applied.

---

## 11. Free-Tier Limitations

- **Render Free Web Service:** Spins down after ~15 minutes of inactivity (causing a 30–60s cold-start delay on the next request), uses an ephemeral filesystem, and has monthly free instance-hour limits. Suitable for demos/testing, not high-availability production.
- **Vercel Hobby Plan:** Intended for personal, non-commercial projects with standard bandwidth/build limits. Upgrade to Pro for commercial gym operations.

---

## 12. Razorpay Production Cutover Checklist (When Ready for Live Payments)

1. Complete Razorpay KYC and activate Live Mode.
2. Generate Live API Keys (`rzp_live_...`) and keep them strictly in Render Environment Variables.
3. Configure a Live Webhook URL (`https://<render-url>/api/v1/webhooks/razorpay`) and set `RAZORPAY_WEBHOOK_SECRET` in Render.
4. Perform one controlled low-value live verification transaction before opening to members.
