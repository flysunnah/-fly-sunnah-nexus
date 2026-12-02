# Fly Sunnah Nexus

Privacy-first travel operations workspace. The repository contains a responsive React dashboard, Vercel serverless API routes, a Manifest V3 browser autofill extension, shared validation, database migration and deployment documentation.

## Monorepo
- `apps/web` — React + TypeScript + Vite dashboard
- `apps/api` — local Express development API
- `api/` — Vercel Node.js Functions
- `apps/extension` — user-triggered browser autofill extension
- `packages/shared` — shared TypeScript contracts
- `supabase/migrations` — initial database schema and access posture

## Development
Requires Node.js 20+. Run `npm install`, then `npm run dev`. Build with `npm run typecheck && npm run build`.

## Deployment
See [Vercel deployment guide](docs/VERCEL_DEPLOYMENT.md). Vercel Git integration deploys previews and production from the linked repository. Supabase is an optional external data/auth provider and must be configured before persistent records work.

## Security
See [Security](docs/SECURITY.md). The extension never auto-submits forms or bypasses CAPTCHA, OTP, authentication or access controls. Never commit secrets or real identity documents.

## Status
Vercel build configuration and serverless endpoints are included. Production operation still requires Supabase provisioning, trusted staff roles, environment variables, UI authentication wiring, and successful deployment verification.
