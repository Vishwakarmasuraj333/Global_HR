# Global HR — Security Architecture & Audit

This document summarizes the implemented security controls, verified guarantees, and remaining hardening backlog for **Global HR**.

## 1. Authentication & Session Security
- **Password Hashing:** `bcryptjs` with **12 rounds** (`src/lib/security/password.ts`). Plaintext passwords are never stored, returned, or logged.
- **Password Policy (`src/lib/security/password-policy.ts`):**
  - Client generator uses **strictly `crypto.getRandomValues()`** with rejection sampling (zero `Math.random()`, zero hardcoded fallback).
  - Server-side Zod validation (`registerSchema`, `resetPasswordSchema`) rejects short passwords (< 8 chars), missing upper/lower/digit, common weak dictionary passwords (including digit/symbol variants), 3+ repeated consecutive characters, and 4+ ascending/descending or keyboard sequences.
- **Sessions (`src/lib/auth/session.ts`):**
  - Signed HS256 JWT via `jose` (`iss: "global-hr"`, `aud: "global-hr-app"`), configurable TTL (`SESSION_TTL_HOURS`, default 24h, clamped 1–720h).
  - Stored in `ghr_session` cookie with `HttpOnly`, `SameSite=Lax`, `Path=/`, and `Secure` in production (`NODE_ENV === "production"`).
  - `AUTH_SECRET` must be >= 32 random bytes in production (throws in prod if missing/too short).
- **Email Verification & Password Reset:**
  - Opaque CSPRNG tokens (`crypto.randomBytes`), **SHA-256 hashed** at rest in PostgreSQL.
  - Password reset consumes token and invalidates sibling unused tokens atomically inside a Prisma `$transaction`.
  - Forgot-password returns a generic `200` response to prevent email enumeration.

## 2. Authorization (RBAC) & Multi-Tenant Isolation
- **Edge Middleware (`src/middleware.ts`):** Protects `/dashboard`, `/admin`, and `/hrms` routes; verifies JWT signature and redirects non-admin users away from `/admin`.
- **Server-Side RBAC (`src/lib/auth/rbac.ts`):** 7 system roles (`SUPER_ADMIN`, `ADMIN`, `HR_MANAGER`, `EMPLOYEE`, `VENDOR`, `SUPPORT`, `PARTNER`) backed by `Role`, `Permission`, and `RolePermission` tables.
- **Strict Tenant Isolation (`src/lib/auth/tenant.ts`):**
  - Non-admin users are **always locked to their DB-verified primary `OrganizationMember.organizationId`** — JWT claims are re-verified against PostgreSQL.
  - Admin tenant switching (`POST /api/hrms/switch-tenant`) requires `SUPER_ADMIN`/`ADMIN`, validates UUID + DB existence, and stores the active tenant in an `HttpOnly` `ghr_active_org` cookie.
- **Document Storage Isolation (`src/app/api/hrms/documents/route.ts`):**
  - S3/R2 object keys are namespaced as `<organizationId>/<category>/<uuid>-<safeFilename>`.
  - Download signing enforces `isKeyOwnedByTenant` (rejects cross-tenant keys and path traversal with HTTP `403`).
  - Honest HTTP `503` when object storage is unconfigured.

## 3. Input Validation, Injection & Abuse Controls
- **Zod Validation:** Every mutation route parses and validates input with Zod (`src/lib/validations/schemas.ts`, `hrms.ts`).
- **UUID Validation & Safe Errors:** Dynamic routes validate UUIDs (`isValidUuid`) and map Prisma errors cleanly (`handlePrismaError`) without leaking stack traces or DB internals.
- **SQL Injection Prevention:** All queries use parameterized Prisma ORM calls / tagged template `$queryRaw`.
- **Honeypot Anti-Spam:** Public lead/registration/contact endpoints silently accept bot submissions when the hidden `website` field is populated.
- **Rate Limiting (`src/lib/security/rate-limit.ts`):**
  - Applied to all public lead and auth mutation endpoints (`/api/trials`, `/api/contact`, `/api/auth/login`, `register`, `forgot-password`, `reset-password`, `verify-email`).
  - Uses **Upstash Redis** when `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN` are set; falls back to pruned in-memory Map (`MAX_BUCKETS = 10,000`).
- **Webhook Security (`src/lib/billing/stripe.ts`):** Constant-time HMAC-SHA256 `Stripe-Signature` verification with 300s replay tolerance and idempotent audit-log tracking.
- **Audit Logging (`src/services/audit.service.ts`):** Records logins, failures, registrations, admin mutations, RBAC changes, and document signing with IP and user-agent.
- **Log Redaction (`src/lib/monitoring/logger.ts`):** Automatically redacts `password`, `token`, `secret`, `authorization`, and `cookie` fields.

## 4. Security Headers (`next.config.ts`)
- `X-Powered-By` disabled (`poweredByHeader: false`)
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: SAMEORIGIN`
- `X-Permitted-Cross-Domain-Policies: none`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`
- `Content-Security-Policy`: restricts `default-src`, `object`/`frame-ancestors`, `base-uri`, `form-action`, and allows Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`).

## 5. Remaining Hardening Recommendations (Backlog)
1. **Strict Nonce-Based CSP:** Replace `'unsafe-inline' 'unsafe-eval'` in `script-src` with per-request nonces once verified against Next.js 15 runtime and Three.js shaders.
2. **Distributed Rate Limiting in Prod:** Always configure `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN` on serverless / multi-instance deployments (in-memory buckets reset per cold start).
3. **CSRF Origin Check:** Add explicit `Origin` / `Referer` validation on state-changing cookie-authenticated endpoints as defense-in-depth alongside `SameSite=Lax`.
4. **Prisma Migrations:** Generate and commit an initial `prisma/migrations/` baseline instead of relying on `prisma db push` in production.
5. **Email Verification Enforcement (Optional Policy):** Currently users can sign in immediately with `ACTIVE` status while receiving a verification link; enforce `emailVerifiedAt !== null` before sensitive actions if required by compliance.
6. **Account Lockout / Captcha:** Consider progressive backoff or Cloudflare Turnstile on `/api/auth/login` and `/api/auth/register` under heavy bot traffic.
