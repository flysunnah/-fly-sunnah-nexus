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


## Verified-source and document tools
The Visa Desk now includes:
- An official-source register with primary government or standards links for Indian visa applications from Bangladesh, India's e-Visa service, Malaysia's Immigration Department/MyVISA, Malaysia's visa-requirement page, European Commission Schengen guidance, IATA Travel Centre, and ICAO Doc 9303.
- An in-browser ICAO TD3 MRZ format/check-digit validator. It validates 44-character line structure and the four standard check digits; it does **not** authenticate a passport, inspect an e-passport chip, check revocation, or establish visa eligibility.
- The MRZ text is held in component memory only and is not written to localStorage or sent to a server by this feature.

The source register is a curated starter set, not a complete country database. Each user-facing case still requires checking the destination authority's live page and the applicant's exact nationality, residence, purpose and travel dates. No automated scraping is used to infer legal rules. IATA is an industry travel-document reference, not a government application portal.

## Data and deployment boundaries
- Applicant and visa-case records currently use browser localStorage. This is device/browser-specific and is not encrypted cloud storage or multi-user synchronization.
- Do not enter passport numbers, MRZs, bank statements, credentials, or other high-risk personal data into the local case fields.
- Production multi-user use requires provisioning Supabase, applying the database migration, configuring Auth and Row Level Security, setting deployment environment variables, and completing a successful end-to-end deployment test.
- Government portals, appointment systems, visa decisions, airline/GDS inventory, payments, email and SMS are not connected unless a documented authorized integration is separately configured.
- Never present a checklist, calculator, or MRZ check-digit result as a visa approval, border-entry guarantee, or document-authenticity verdict.
