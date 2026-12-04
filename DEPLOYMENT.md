# RepForge — Deployment Guide (Render + Vercel Same-Origin Proxy + MongoDB Atlas)

This guide provides the exact configuration to deploy **RepForge** using:
- **Backend:** Render (Free Web Service)
- **Frontend:** Vercel (Hobby/Free) with **Same-Origin API Reverse Proxy**
- **Database:** MongoDB Atlas
- **Payments:** Razorpay Test Mode (with a separate Live Mode cutover checklist)

---

## 1. Deployment Architecture (Same-Origin API Proxy)

```text
Browser (HTTPS on https://<your-vercel-domain>.vercel.app)
   │
   ├──► Vercel Static CDN (React + Vite SPA)
   │       VITE_API_BASE_URL=/api/v1
   │
   └──► Vercel External Rewrite (/api/:path* ──► https://<your-render-service>.onrender.com/api/:path*)
           │
           ▼
        Render Web Service (Node.js + Express ESM API)
           CLIENT_URL=https://<your-vercel-domain>.vercel.app
           COOKIE_SAMESITE=lax (host-only HttpOnly + Secure cookies on Vercel origin)
           Cache-Control: no-store on all auth/user/membership/payment/admin routes
           │
           ├──► MongoDB Atlas (Mongoose + Replica Set Transactions)
           └──► Razorpay API (Server-side Order Creation & Payment Verification)
```

> **Why Same-Origin Proxy?** Browsers restrict third-party cookies between `*.vercel.app` and `*.onrender.com`. By routing `/api/:path*` through Vercel's external rewrite (`client/vercel.json`) with `VITE_API_BASE_URL=/api/v1`, all API requests and HttpOnly cookies (`rf_access_token`, `rf_refresh_token` with `path: /api/v1/auth`, `sameSite: lax`, `secure: true`, no `COOKIE_DOMAIN`) stay strictly **same-origin** on your Vercel domain.

---

## 2. Local vs Production Configuration

| Environment | Frontend `VITE_API_BASE_URL` | Backend `CLIENT_URL` | Backend `COOKIE_SAMESITE` |
|---|---|---|---|
| **Local Dev** (`client/.env`, `server/.env`) | `http://localhost:5000/api/v1` | `http://localhost:5173` | `lax` |
| **Production** (Vercel & Render dashboards) | `/api/v1` | `https://<your-vercel-domain>.vercel.app` | `lax` |

---

## 3. Render Backend Deployment

Reference: [Render Node/Express Docs](https://render.com/docs/deploy-node-express-app)

| Setting | Value |
|---|---|
| **Repository** | `Prajwal-dev-dsa/RepForge` |
| **Branch** | `main` |
| **Root Directory** | `server` |
| **Runtime** | `Node` |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |
| **Health Check Path** | `/api/v1/health` |

### Render Environment Variables

| Variable | Value | Notes |
|---|---|---|
| `NODE_ENV` | `production` | Enables `Secure` cookie flag |
| `MONGODB_URI` | Production Atlas URI | Preserve existing secret |
| `JWT_ACCESS_SECRET` | Existing 64+ char secret | Preserve existing secret (do not regenerate) |
| `JWT_REFRESH_SECRET` | Existing 64+ char secret | Preserve existing secret (do not regenerate) |
| `CLIENT_URL` | `https://<your-vercel-domain>.vercel.app` | Exact Vercel origin (no trailing slash) |
| `COOKIE_SAMESITE` | `lax` | Works with Vercel same-origin proxy |
| `COOKIE_DOMAIN` | *(unset / removed)* | Host-only cookies on Vercel origin |
| `RAZORPAY_KEY_ID` | `rzp_test_...` | Preserve existing Test Mode key |
| `RAZORPAY_KEY_SECRET` | Razorpay Test Key Secret | Preserve existing secret |
| `RAZORPAY_WEBHOOK_SECRET` | Optional webhook secret | Only if using webhooks |

> **Redeploy Render** after updating `CLIENT_URL` or `COOKIE_SAMESITE`.

---

## 4. Vercel Frontend Deployment

Reference: [Vercel Vite Docs](https://vercel.com/docs/frameworks/frontend/vite)

1. Update `client/vercel.json` with your actual Render backend URL:
   ```json
   {
     "$schema": "https://openapi.vercel.sh/vercel.json",
     "rewrites": [
       {
         "source": "/api/:path*",
         "destination": "https://YOUR-ACTUAL-RENDER-SERVICE.onrender.com/api/:path*"
       },
       {
         "source": "/(.*)",
         "destination": "/index.html"
       }
     ]
   }
   ```
2. Configure Vercel Project Settings:

| Setting | Value |
|---|---|
| **Framework Preset** | `Vite` |
| **Root Directory** | `client` |
| **Install Command** | `npm install` |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |

3. Set Vercel Environment Variable (Production & Preview):

| Variable | Value |
|---|---|
| `VITE_API_BASE_URL` | `/api/v1` |

> **Important:** Vite injects `VITE_*` variables at **build time**. Trigger a **Redeploy** in Vercel after changing `VITE_API_BASE_URL` or `client/vercel.json`.

---

## 5. Razorpay Webhooks

If you enable `POST /api/v1/webhooks/razorpay`, point Razorpay's webhook URL directly to your Render backend:
`https://<your-render-service>.onrender.com/api/v1/webhooks/razorpay`
(Webhooks are server-to-server and do not need to pass through Vercel.)

---

## 6. Deployed Smoke-Test & Troubleshooting

- **Verify `Refresh token is missing` is resolved:**
  1. Log in on `https://<your-vercel-domain>.vercel.app/login`.
  2. In DevTools → Network, verify `POST /api/v1/auth/login` goes to your Vercel domain and returns `Set-Cookie: rf_refresh_token=...; Path=/api/v1/auth; HttpOnly; Secure; SameSite=Lax`.
  3. Refresh the page and click **Continue to Payment** on Checkout; verify `POST /api/v1/payments/orders` succeeds without `Refresh token is missing`.
- **403 `ORIGIN_FORBIDDEN`:** Ensure `CLIENT_URL` on Render matches the exact `https://<your-vercel-domain>.vercel.app` origin.
- **Render Free-Tier Note:** Free Render instances spin down after ~15 minutes of inactivity (30–60s cold-start delay on the next request).
