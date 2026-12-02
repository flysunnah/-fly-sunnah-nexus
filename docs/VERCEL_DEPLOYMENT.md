# Vercel deployment

This repository is configured as a Vercel monorepo rooted at the repository root. Vercel builds the Vite application from the npm workspace and serves the `api/*.js` files as Node.js Functions.

## Required configuration

1. Create a Supabase project and run `supabase/migrations/202612030001_initial_schema.sql` in its SQL editor.
2. Create an authenticated user and set that user's `app_metadata.role` to `admin` (or `staff`) using the trusted Supabase Admin API. Never set privileged roles from the browser.
3. In Vercel Project Settings, configure `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `APP_ORIGINS` for Production, Preview and Development as appropriate.
4. Keep the service-role key server-only. Never prefix it with `VITE_`.
5. Trigger a deployment and verify `/api/health` and authenticated `/api/records`.

## Current integration boundaries

- `/api/health` is a live runtime health check.
- `/api/leads` stores explicit-consent enquiries only when Supabase environment variables and the schema are configured. It returns 503 without storing when not configured.
- `/api/records` requires a valid Supabase access token and a trusted server-managed `app_metadata.role` of `admin` or `staff`.
- The current dashboard UI remains local-first. Wire the sign-in flow and records API before exposing case management to staff or customers.
- No airline GDS, visa authority, hotel inventory, payment processor, email/SMS gateway or AI provider is connected by default. Add only after credentials, contracts and test accounts are supplied.

## Release safety

Use Vercel preview deployments first. Configure production environment variables only after verifying the schema, role assignment, allowed origins, retention policy and backup strategy. Never commit secrets or real passport/customer data.
