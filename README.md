# Fly Sunnah Nexus

A privacy-first travel operations workspace with a responsive web dashboard, lightweight API and browser autofill extension.

## Workspace
- `apps/web` — React + Vite dashboard
- `apps/api` — Express API with health and consent-validated lead intake
- `apps/extension` — Manifest V3 browser extension; user-triggered autofill only
- `packages/shared` — shared validation and types

## Development
Use Node.js 20+ and npm. Run `npm install`, then `npm run dev`.

## Privacy and safety
Applicant profiles stay in browser local storage unless explicitly exported. The extension requires a user click, does not auto-submit forms, and does not bypass CAPTCHA, OTP, or access controls. Do not store passport scans or sensitive identity documents in an unprotected environment.

## Status
This repository is an initial implementation. Review the API persistence, authentication, deployment configuration and security controls before production use.
