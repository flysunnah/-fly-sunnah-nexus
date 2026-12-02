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

## Visa operations workspace
The bilingual Visa Desk includes local visa-case intake and stage tracking, a general document checklist, additional work-permit due-diligence checks, passport-expiry and planned-stay calculators, a user-entered processing-date estimator, and interview-preparation prompts. Visa cases are stored in the current browser only and can be exported as JSON. These are administrative preparation tools, not a visa eligibility engine or government integration. Country-specific requirements, fees, appointment availability and processing times must be verified with the relevant official authority.

## Security
See [Security](docs/SECURITY.md). The extension never auto-submits forms or bypasses CAPTCHA, OTP, authentication or access controls. Never commit secrets or real identity documents.

## Status
Vercel build configuration and serverless endpoints are included. Production operation still requires Supabase provisioning, trusted staff roles, environment variables, UI authentication wiring, and successful deployment verification.
