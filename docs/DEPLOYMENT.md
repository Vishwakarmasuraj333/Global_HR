# Global HR — Deployment Guide

This guide covers deploying **Global HR** to production safely using **Vercel** (or any Node.js container host) with a **managed PostgreSQL** database.

> **Never commit `.env` or place real secrets in documentation or source control.**

## 1. Prerequisites
- Node.js 20+ (LTS)
- Managed PostgreSQL 15/16 database (**Neon**, **Supabase**, **AWS RDS**, or **Railway**) — **do NOT use local PGlite (`127.0.0.1:5433`) in production**
- Optional (recommended for multi-instance production):
  - **Upstash Redis** for distributed rate limiting
  - **Resend** for transactional email delivery
  - **Stripe** for online subscription checkout & webhooks
  - **AWS S3 / Cloudflare R2** for private document uploads/downloads

## 2. Required Environment Variables
Set these in your hosting provider's secret manager (e.g. Vercel → Project → Settings → Environment Variables):

| Variable | Required | Description |
| :--- | :---: | :--- |
| `DATABASE_URL` | **Yes** | Pooled PostgreSQL URL (`?sslmode=require&pgbouncer=true&connection_limit=5`) |
| `AUTH_SECRET` | **Yes** | Strong random secret (min 32 bytes; generate with `openssl rand -base64 48`) |
| `SESSION_TTL_HOURS` | No | Session duration in hours (default `24`, max `720`) |
| `TRIAL_DURATION_DAYS` | No | Free trial length in days (default `14`) |
| `NEXT_PUBLIC_APP_URL` | **Yes** | Canonical HTTPS origin (e.g. `https://global-hr-one.vercel.app`) |
| `NEXT_PUBLIC_SITE_NAME` | No | Display brand name (default `Global HR`) |
| `RESEND_API_KEY` | Recommended | Resend API key for real email delivery |
| `EMAIL_FROM` | Recommended | Verified sender address |
| `ADMIN_NOTIFICATION_EMAIL` | Recommended | Admin alert inbox |
| `UPSTASH_REDIS_REST_URL` | Recommended | Distributed rate limiter REST URL |
| `UPSTASH_REDIS_REST_TOKEN` | Recommended | Distributed rate limiter REST token |
| `STRIPE_SECRET_KEY` | Optional | Stripe server secret key (`sk_...`) |
| `STRIPE_WEBHOOK_SECRET` | Optional | Stripe webhook signing secret (`whsec_...`) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Optional | Stripe publishable key (`pk_...`) |
| `S3_BUCKET` / `S3_REGION` / `S3_ACCESS_KEY_ID` / `S3_SECRET_ACCESS_KEY` | Optional | Private object storage credentials |
| `S3_ENDPOINT` | Optional | Custom endpoint for Cloudflare R2 / S3-compatible hosts |

## 3. Database Migration & Initial Baseline
This repository currently uses `prisma/schema.prisma` without a committed `prisma/migrations/` folder. Before running against a fresh production database:

1. **Create initial baseline migration (run once from a dev/CI machine against a clean DB):**
   ```bash
   npx prisma migrate dev --name init_baseline
   ```
   Commit the generated `prisma/migrations/` directory to Git.
2. **Apply migrations in production CI/CD (non-pooled direct DB URL):**
   ```bash
   DATABASE_URL="<DIRECT_POSTGRES_URL>" npx prisma migrate deploy
   ```
3. **Seed required system roles, permissions, and plans (NEVER use dev passwords in prod):**
   ```bash
   SEED_ADMIN_EMAIL="admin@yourdomain.com" \
   SEED_ADMIN_PASSWORD="<STRONG_UNIQUE_PASSWORD>" \
   DATABASE_URL="<DIRECT_POSTGRES_URL>" \
   npm run db:seed
   ```
   > Only run `prisma/seed-hrms.ts` in staging/demo environments — never populate synthetic employees into a live customer production database.

## 4. Vercel Deployment Checklist
1. Push repository to GitHub (`main` branch).
2. Import project in Vercel (Build Command: `npm run build`, Output: Next.js default).
3. Configure all required environment variables for **Production** (and Preview if desired).
4. Trigger a **Redeploy** after setting/updating `DATABASE_URL` or `AUTH_SECRET`.
5. Verify live health and readiness endpoints:
   - `GET https://<your-domain>/api/health` → HTTP `200`, `{"status":"ok","database":"connected"}`
   - `GET https://<your-domain>/api/ready` → HTTP `200`, `{"status":"ready","checks":{"database":true,"authSecretConfigured":true,...}}`

## 5. Known Troubleshooting
- **Login returns `500` `"Unable to sign in right now. Please try again."` on Vercel:**
  Check `/api/ready`. If `"database": false`, verify `DATABASE_URL` in Vercel is a reachable cloud PostgreSQL connection string with SSL enabled (not `127.0.0.1:5433`).
- **Backups & Restore:** See `docs/PRODUCTION.md` for `pg_dump`, PITR, and quarterly restore drill procedures.
- **HTTPS & Domain:** Enforce HTTPS at the edge/CDN (Vercel enables TLS automatically); `Strict-Transport-Security` header is already configured in `next.config.ts`.
