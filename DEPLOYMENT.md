# CorpVerse — Complete Step-by-Step Deployment Guide

This guide walks through every step required to take **CorpVerse** from a clean checkout to a verified, production-ready deployment—covering both **Docker Compose** (single-host / VPS) and **Managed Cloud** (Vercel/Netlify + Render/Railway/Fly.io + MongoDB Atlas).

---

## Step 1: Prerequisites & Required Accounts

Ensure you have the following before deploying:

1. **Runtime & Tooling (for local build/checks):**
   - Node.js `>= 22` and npm `>= 10`
   - Git
   - Docker & Docker Compose v2 (if using Container / VPS deployment)
2. **Database:**
   - **MongoDB 7.0+** configured as a **Replica Set** (required for multi-document ACID transactions in `ExpService`, `CorpCoinService`, `FounderService`, and `Application` acceptance).
   - For managed hosting, **MongoDB Atlas (M0+)** provides a replica set out of the box.
3. **LLM Provider API Keys (at least one, ideally all three for automatic failover):**
   - `GEMINI_API_KEY` (Google AI Studio / Gemini)
   - `OPENAI_API_KEY` (OpenAI)
   - `GROQ_API_KEY` (Groq Cloud)
   - Optional: `GROQ_RESUME_API_KEY` (isolated quota key dedicated to resume parsing)
4. **Transactional Email (Production):**
   - SMTP credentials (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`) from Resend, Postmark, SendGrid, Brevo, or AWS SES when `EMAIL_SERVICE_TYPE=smtp`.
   - For staging/demo without SMTP, set `EMAIL_SERVICE_TYPE=console` (verification URLs print to server logs).

---

## Step 2: Generate Cryptographic Production Secrets

CorpVerse enforces fail-fast validation in `server/src/config/env.ts` (`validateEnv`). When `NODE_ENV=production`, the server **refuses to start** if default development secrets are used.

Run these three commands locally to generate independent 64-character hex secrets:

```bash
openssl rand -hex 32   # -> JWT_ACCESS_SECRET
openssl rand -hex 32   # -> JWT_REFRESH_SECRET
openssl rand -hex 32   # -> AI_KEY_VAULT_SECRET
```

Store these in your secret manager or hosting dashboard—never commit them to git.

---

## Step 3: Pre-Deployment Verification (Local Gate)

Run the full verification pipeline on your clean `main` branch before deploying:

```bash
# 1. Install exact workspace dependencies
npm ci

# 2. Run all server & client tests
npm run test --workspaces

# 3. Verify TypeScript compilation & Vite production bundle
npm run build

# 4. Run linter & formatting checks (when devDependencies are installed)
npm run lint
npm run format:check
```

Expected results:
- `server/dist/` and `client/dist/` compile with 0 errors.
- All unit and integration suites pass.

---

## Step 4: Choose Your Deployment Topology

Pick **Option A** (Docker Compose on a VPS / local server) or **Option B** (Managed Cloud split hosting).

---

### Option A: Docker Compose Deployment (Single Host / VPS)

CorpVerse ships with multi-stage production Dockerfiles (`server/Dockerfile`, `client/Dockerfile`), Nginx reverse proxy (`client/nginx.conf`), and `docker-compose.yml`.

#### A1. Create a root `.env` file for Compose
Create `.env` in the repository root (already gitignored):

```env
# Database (uses the mongodb service by default, or replace with MongoDB Atlas SRV URI)
MONGODB_URI=mongodb://mongodb:27017/corpverse

# Origins & Public URL
# Replace http://localhost:3000 with https://yourdomain.com in public production
CLIENT_ORIGIN=http://localhost:3000
CORS_ORIGIN=http://localhost:3000
APP_URL=http://localhost:3000

# Client build-time API URL (keep /api/v1 when Nginx proxies /api/ -> server:4000)
VITE_API_URL=/api/v1

# Cookie settings:
# - Use COOKIE_SECURE=false and COOKIE_SAME_SITE=lax ONLY for local HTTP (http://localhost:3000)
# - Use COOKIE_SECURE=true and COOKIE_SAME_SITE=strict when serving over HTTPS
COOKIE_SECURE=false
COOKIE_SAME_SITE=lax
TRUST_PROXY=true

# Replace with the three values generated in Step 2
JWT_ACCESS_SECRET=REPLACE_WITH_64_CHAR_HEX_1
JWT_REFRESH_SECRET=REPLACE_WITH_64_CHAR_HEX_2
AI_KEY_VAULT_SECRET=REPLACE_WITH_64_CHAR_HEX_3

# AI Providers (supply at least one)
GEMINI_API_KEY=your_gemini_key
OPENAI_API_KEY=your_openai_key
GROQ_API_KEY=your_groq_key
GROQ_RESUME_API_KEY=

# Email
EMAIL_SERVICE_TYPE=console
EMAIL_FROM=CorpVerse <noreply@corpverse.com>
```

> **Note on MongoDB Transactions in Local Docker:** A single standalone `mongo:7.0` container does not enable replica set transactions unless initialized as a single-node replica set (`--replSet rs0`). For production workloads requiring ACID transactions, point `MONGODB_URI` to a **MongoDB Atlas** cluster (or configure `rs0` in MongoDB).

#### A2. Build and start the stack
```bash
docker compose up -d --build
```

#### A3. Verify container health
```bash
docker compose ps
curl -f http://localhost:4000/api/health
curl -I http://localhost:3000/
```

#### A4. Front with HTTPS / TLS in Public Production (VPS)
When deploying on a VPS (Ubuntu/Debian) with a domain (e.g., `corpverse.yourdomain.com`):
1. Point your DNS `A` record to the VPS IP.
2. Put **Caddy** or **Certbot + host Nginx** in front of port `3000` to terminate TLS 1.3 automatically.
3. Update `.env`:
   - `CLIENT_ORIGIN=https://corpverse.yourdomain.com`
   - `CORS_ORIGIN=https://corpverse.yourdomain.com`
   - `APP_URL=https://corpverse.yourdomain.com`
   - `COOKIE_SECURE=true`
   - `COOKIE_SAME_SITE=strict`
4. Restart: `docker compose up -d`

---

### Option B: Managed Cloud Deployment (Vercel/Netlify + Render/Railway + Atlas)

#### B1. Provision MongoDB Atlas
1. Create a MongoDB Atlas cluster (M0 free tier or higher).
2. Under **Database Access**, create a database user with `readWrite` permissions on the `corpverse` database.
3. Under **Network Access**, allow your backend host's egress IPs (or `0.0.0.0/0` if dynamic egress).
4. Copy the connection string:
   ```
   mongodb+srv://<user>:<password>@<cluster>.mongodb.net/corpverse?retryWrites=true&w=majority
   ```

#### B2. Deploy Backend (`@corpverse/server`) on Railway (Recommended — Preconfigured) / Render / Fly.io

CorpVerse includes a preconfigured **`railway.toml`** at the repository root that builds `server/Dockerfile`, enables `/api/health` checks, sets `sleepApplication = false`, and restarts automatically on failure.

1. Connect your GitHub repository in Railway (**New Project → Deploy from GitHub Repo**).
2. Railway reads `railway.toml` automatically (`builder = "DOCKERFILE"`, `dockerfilePath = "server/Dockerfile"`).
   - Railway injects `PORT` dynamically at runtime, and both `server.ts` and `server/Dockerfile` `HEALTHCHECK` honor `process.env.PORT`.
   - Under **Settings → Networking → Public Networking**, click **Generate Domain** (e.g. `https://corpverse-server.up.railway.app`).
3. Set Environment Variables in Railway (**Variables** tab):
   - `NODE_ENV=production`
   - `TRUST_PROXY=true`
   - `MONGODB_URI=<your-atlas-connection-string>`
   - `CLIENT_ORIGIN=https://your-frontend-domain.com` (comma-separated if multiple, e.g. `https://app.example.com,https://www.example.com`)
   - `APP_URL=https://your-frontend-domain.com`
   - `JWT_ACCESS_SECRET=<64-char-hex>`
   - `JWT_REFRESH_SECRET=<64-char-hex>`
   - `AI_KEY_VAULT_SECRET=<64-char-hex>`
   - `GEMINI_API_KEY=<key>`
   - `OPENAI_API_KEY=<key>`
   - `GROQ_API_KEY=<key>`
   - `GROQ_RESUME_API_KEY=<optional-key>`
   - `EMAIL_SERVICE_TYPE=smtp` (or `console` for testing)
   - `EMAIL_FROM=CorpVerse <noreply@yourdomain.com>`
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` (if `smtp`)
   - Optional self-ping: `KEEP_ALIVE_URL=https://corpverse-server.up.railway.app/api/health` and `KEEP_ALIVE_INTERVAL_MS=540000` (9 min).
4. **Keep Railway Alive Automatically (Free-Tier / App-Sleeping Protection):**
   - An in-process `setInterval` inside a container freezes if the host puts an idle container to sleep, so CorpVerse ships **`.github/workflows/keep-alive.yml`** (runs every 10 minutes via GitHub Actions).
   - Enable it in 10 seconds:
     1. Go to your GitHub repo → **Settings → Secrets and variables → Actions → Variables**.
     2. Click **New repository variable** → Name: `RAILWAY_HEALTH_URL`, Value: `https://your-railway-domain.up.railway.app/api/health`.
     3. Go to **Actions → Keep Backend Alive → Run workflow** once to confirm it prints `"Backend responded healthy."`.
   - *Note on Railway Free/Trial Limits:* Railway free plans allocate monthly compute credits/hours. External pings keep the service warm and responsive while credits are available, but do not extend Railway's billing credit cap.
5. **CRITICAL — Cookie Settings for Cross-Domain Hosting:**
   - **Same-Site / Custom Subdomains** (e.g., Frontend `https://app.yourdomain.com`, Backend `https://api.yourdomain.com` or `/api` rewrite):
     - `COOKIE_SECURE=true`
     - `COOKIE_SAME_SITE=strict` (or `lax`)
   - **Different Root Domains** (e.g., `https://corpverse.vercel.app` calling `https://corpverse-server.up.railway.app`):
     - `COOKIE_SECURE=true`
     - `COOKIE_SAME_SITE=none` (required by browsers so the `httpOnly` `refreshToken` cookie is sent cross-site)

#### B3. Deploy Frontend (`@corpverse/client`) on Vercel / Netlify / Cloudflare Pages
1. Connect the same GitHub repository.
2. Configure the build:
   - **Root Directory:** `.` (or `client` if workspace deps aren't needed, though root `.` guarantees consistent lockfile install)
   - **Build Command:** `npm ci && npm run build -w @corpverse/client`
   - **Output Directory:** `client/dist`
3. Configure SPA fallback (important so `/jobs`, `/applications`, `/admin`, etc. do not 404 on refresh):
   - **Vercel:** Create `client/vercel.json` or configure rewrite `/* -> /index.html`.
   - **Netlify:** Add `_redirects` rule `/* /index.html 200`.
4. Set Frontend Build Environment Variable:
   - `VITE_API_URL=https://your-backend-domain.com/api/v1`
   - `VITE_APP_NAME=CorpVerse`
5. Trigger deploy and verify the static site loads.

---

## Step 5: Seed Initial Data & Bootstrap Admin / Demo Accounts

On boot, `server/src/server.ts` automatically and idempotently seeds:
- Default `domains` (`SOFTWARE_ENGINEERING`, `CLOUD_ENGINEERING`, `AI_ENGINEERING`) and `skills`
- Default `PlatformConfig` (`version: 1`)
- `DEMO` pool AI providers from `GEMINI_API_KEY`, `OPENAI_API_KEY`, `GROQ_API_KEY`
- The 3 Platform Companies and initial jobs (`companyService.seedPlatformCompanies()`)

To seed full simulation personas (Admin, AI Manager, Job Seeker, Employee, Founder) for a demo or staging environment:

```bash
# Local / Cloud shell (with MONGODB_URI configured)
npm run seed:demo
```

Or inside Docker:
```bash
docker compose exec server node -e "import('./server/dist/scripts/seed-demo-data.js')"
# Or run via tsx in a one-off build container / local shell against MONGODB_URI
```

> **Security Warning:** Do **not** leave demo passwords active on a public production database without changing passwords immediately after seeding, or register your real Admin/AI Manager accounts directly and promote `platformRole` securely in MongoDB.

---

## Step 6: Post-Deploy Smoke Verification Checklist

Run through each check against your live URLs before sharing the deployment:

1. **Health Check:**
   ```bash
   curl -s https://your-backend-domain.com/api/health
   ```
   Confirm `"status": "healthy"` and `"database.connected": true`.
2. **CORS & Auth Round-Trip:**
   - Open `https://your-frontend-domain.com/login` in a browser.
   - Sign in, open DevTools → Network, and confirm `POST /api/v1/auth/login` returns `200`, sets the `refreshToken` `httpOnly` cookie, and refreshing the browser page keeps you logged in via `POST /api/v1/auth/refresh`.
3. **AI Operations Console (`/ai-ops`):**
   - Sign in as `AI_MANAGER`, add or verify `PIPELINE` pool provider keys (encrypted via `AI_KEY_VAULT_SECRET`), and click **Test Ping** to confirm live LLM connectivity.
4. **Resume Upload & GridFS:**
   - Upload a test PDF (< 10 MB) in onboarding/profile and confirm `ResumeAnalysis` transitions to `COMPLETED`.
5. **Responsive & Theme Check:**
   - Verify `/` (Landing Page), `/jobs`, and `/workplace` in both **Dark** and **Light** themes and at desktop + mobile (`390px`) viewports.

---

## Step 7: Ongoing Maintenance, Backups & Audits

- **Weekly Ledger Consistency Check:**
  Audits `users.totalExpCached` and `users.corpCoinBalanceCached` against immutable double-entry `expTransactions` and `corpCoinTransactions` ledgers:
  ```bash
  cd server && npx tsx src/scripts/check-consistency.ts
  ```
- **Database Backups:**
  Enable Atlas Continuous Backup (PITR) or schedule `mongodump`:
  ```bash
  mongodump --uri="$MONGODB_URI" --gzip --archive="./corpverse_$(date +%F_%H-%M).gz"
  ```
- **API Key & Secret Rotation:**
  Rotate LLM keys in `/ai-ops` (for `PIPELINE` pool) or environment secrets (for `DEMO` pool) every 90 days.

---

## Step 8: Common Deployment Troubleshooting

| Symptom | Likely Cause | Fix |
| --- | --- | --- |
| Server exits immediately in production | Default dev secrets still set in `JWT_*` or `AI_KEY_VAULT_SECRET` | Generate unique 64-char hex secrets (Step 2) |
| Browser shows `Failed to fetch` / CORS error | `CLIENT_ORIGIN` / `CORS_ORIGIN` doesn't match frontend URL | Set exact `https://...` origin (no trailing slash) on server |
| User logged out on page refresh | `refreshToken` cookie blocked cross-site or missing HTTPS | Set `COOKIE_SECURE=true` and `COOKIE_SAME_SITE=none` (if cross-domain) or proxy `/api` on same domain |
| `429` or `ERR_ERL_UNEXPECTED_X_FORWARDED_FOR` | Express behind reverse proxy without `trust proxy` | Set `TRUST_PROXY=true` in backend env |
| `Transaction numbers are only allowed on a replica set` | Standalone MongoDB instead of Replica Set | Use MongoDB Atlas or start `mongod --replSet rs0` |
| Page refresh on `/jobs` returns 404 | Static host missing SPA rewrite rule | Rewrite `/* -> /index.html` (already handled in `client/nginx.conf`) |
