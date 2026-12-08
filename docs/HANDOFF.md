# CorpVerse Engineering Handoff

## 1. What Was Done
- **Railway Deployment Config & Automatic Keep-Alive (ADR-117):**
  - Added `railway.toml` (`builder = "DOCKERFILE"`, `dockerfilePath = "server/Dockerfile"`, `healthcheckPath = "/api/health"`, `sleepApplication = false`, `restartPolicyType = "ON_FAILURE"`).
  - Updated `server/Dockerfile` `HEALTHCHECK` to use dynamic `process.env.PORT || 4000`.
  - Added `.github/workflows/keep-alive.yml` (pings `RAILWAY_HEALTH_URL` every 10 minutes + manual dispatch).
  - Added `server/src/utils/keepAlive.ts` (`startKeepAlive`) wired into `server/src/server.ts` with graceful shutdown cleanup, configurable via `KEEP_ALIVE_URL` and `KEEP_ALIVE_INTERVAL_MS`.
  - Restored safe placeholder `DEV_*_DEFAULT` strings in `server/src/config/env.ts` so real secrets are never committed to Git.
  - Updated `server/.env.example` and `DEPLOYMENT.md` with Railway setup steps, and added `server/src/tests/keepAlive.test.ts` (3 tests).

## 2. Files Changed
- `railway.toml` — Railway build & deploy configuration.
- `.github/workflows/keep-alive.yml` — Scheduled 10-minute external health ping workflow.
- `server/Dockerfile` — Dynamic `PORT` in container `HEALTHCHECK`.
- `server/src/config/env.ts` — Safe default placeholders + `KEEP_ALIVE_URL` / `KEEP_ALIVE_INTERVAL_MS`.
- `server/src/utils/keepAlive.ts` — Optional periodic HTTP health ping utility.
- `server/src/server.ts` — Starts and gracefully stops keep-alive timer.
- `server/src/tests/keepAlive.test.ts` — Unit tests for `startKeepAlive`.
- `server/.env.example`, `DEPLOYMENT.md` — Documented Railway & keep-alive configuration.
- `docs/DECISIONS.md` (ADR-117), `docs/PROGRESS.md`, `docs/HANDOFF.md`.

## 3. Current Repository State
- **Server Tests:** `49` test files passed, `861` passed | `3` skipped (`npm run test -w @corpverse/server`).
- **Server Build:** `npm run build -w @corpverse/server` succeeded cleanly.
- **Client Tests (prior run, client unchanged):** `21` test files passed, `162` passed.

## 4. Exact Next Steps
1. Delete the 3 local untracked secret files (`AI_KEY_VAULT_SECRET`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`) and generate 3 fresh secrets (`openssl rand -hex 32`) directly inside Railway's **Variables** tab.
2. Deploy from GitHub in Railway (it will auto-detect `railway.toml`), generate a public domain, and add `RAILWAY_HEALTH_URL=https://<your-domain>.up.railway.app/api/health` in GitHub Repo **Settings → Secrets and variables → Actions → Variables**.
3. Follow `DEPLOYMENT.md` Step 6 to smoke-test `/api/health` and auth login.

## 5. Commands to Run
```bash
npm run build
npm run test --workspaces
```

## 6. Known Bugs or Open Items
- Untracked local files `AI_KEY_VAULT_SECRET`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET` and unstaged `package-lock.json` remain in the local working tree (intentionally excluded from Git).

## 7. Conventional Commit Message
`feat(deploy): add Railway config, external keep-alive workflow, and dynamic port healthcheck`

## 8. Unsure Items
- Railway free/trial billing credit caps still govern total monthly runtime hours even with keep-alive pings enabled.
