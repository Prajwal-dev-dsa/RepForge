# RepForge — Deployment Guide (Render + Vercel Same-Origin Proxy + MongoDB Atlas)

This guide documents the production deployment architecture for **RepForge**:
- **Frontend (Vercel):** https://repforge-rust.vercel.app
- **Backend (Render):** https://repforge-avl8.onrender.com
- **Database:** MongoDB Atlas
- **Payments:** Razorpay Test Mode (with a separate Live Mode cutover checklist)

---

## 1. Deployment Architecture (Same-Origin API Proxy)

```text
Browser (HTTPS on https://repforge-rust.vercel.app)
   │
   ├──► Vercel Static CDN (React + Vite SPA)
   │       VITE_API_BASE_URL=/api/v1
   │
   └──► Vercel External Rewrite (/api/:path* ──► https://repforge-avl8.onrender.com/api/:path*)
           │
           ▼
        Render Web Service (Node.js + Express ESM API)
           CLIENT_URL=https://repforge-rust.vercel.app
           COOKIE_SAMESITE=lax (host-only HttpOnly + Secure cookies on Vercel origin)
           Cache-Control: no-store on all auth/user/membership/payment/admin routes
           │
           ├──► MongoDB Atlas (Mongoose + Replica Set Transactions)
           └──► Razorpay API (Server-side Order Creation & Payment Verification)
```

> **Why Same-Origin Proxy?** Browsers restrict third-party cookies between `*.vercel.app` and `*.onrender.com`. Routing `/api/:path*` through Vercel's external rewrite (`client/vercel.json`) with `VITE_API_BASE_URL=/api/v1` keeps all API requests and HttpOnly cookies (`rf_access_token`, `rf_refresh_token` with `path: /api/v1/auth`, `sameSite: lax`, `secure: true`, no `COOKIE_DOMAIN`) strictly **same-origin** on `https://repforge-rust.vercel.app`.

---

## 2. Local vs Production Configuration

| Environment | Frontend `VITE_API_BASE_URL` | Backend `CLIENT_URL` | Backend `COOKIE_SAMESITE` |
|---|---|---|---|
| **Local Dev** (`client/.env`, `server/.env`) | `http://localhost:5000/api/v1` | `http://localhost:5173` | `lax` |
| **Production** (Vercel & Render dashboards) | `/api/v1` | `https://repforge-rust.vercel.app` | `lax` |

---

## 3. Render Backend Deployment (`https://repforge-avl8.onrender.com`)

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
| `CLIENT_URL` | `https://repforge-rust.vercel.app` | Exact Vercel origin (no trailing slash) |
| `COOKIE_SAMESITE` | `lax` | Works with Vercel same-origin proxy |
| `COOKIE_DOMAIN` | *(unset / removed)* | Host-only cookies on Vercel origin |
| `RAZORPAY_KEY_ID` | `rzp_test_...` | Preserve existing Test Mode key |
| `RAZORPAY_KEY_SECRET` | Razorpay Test Key Secret | Preserve existing secret |
| `RAZORPAY_WEBHOOK_SECRET` | Optional webhook secret | Only if using webhooks |

> **Redeploy Render** after updating `CLIENT_URL` or `COOKIE_SAMESITE`.

---

## 4. Vercel Frontend Deployment (`https://repforge-rust.vercel.app`)

Reference: [Vercel Vite Docs](https://vercel.com/docs/frameworks/frontend/vite)

1. Committed [client/vercel.json](file:///c:/Users/Win11/Projects/RepForge/client/vercel.json):
   ```json
   {
     "$schema": "https://openapi.vercel.sh/vercel.json",
     "rewrites": [
       {
         "source": "/api/:path*",
         "destination": "https://repforge-avl8.onrender.com/api/:path*"
       },
       {
         "source": "/(.*)",
         "destination": "/index.html"
       }
     ]
   }
   ```
2. Vercel Project Settings:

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

> **Important:** Vite injects `VITE_*` variables at **build time**. Trigger a **Redeploy** in Vercel after changing `VITE_API_BASE_URL`.

---

## 5. Razorpay Webhooks

If you enable `POST /api/v1/webhooks/razorpay`, point Razorpay's webhook URL directly to Render:
`https://repforge-avl8.onrender.com/api/v1/webhooks/razorpay`

---

## 6. Deployed Smoke-Test & Troubleshooting

1. Visit `https://repforge-rust.vercel.app/login` and sign in.
2. Refresh the page and verify you remain authenticated.
3. Select a plan on `/membership`, proceed to `/checkout`, and click **Continue to Payment** — verify `POST /api/v1/payments/orders` succeeds without `Refresh token is missing`.
4. **Render Free-Tier Note:** Free Render instances spin down after ~15 minutes of inactivity (30–60s cold-start delay on the first request).
