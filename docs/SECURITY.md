# Security and privacy

- The current dashboard still stores applicant records in browser local storage. It is a local workspace, not a multi-user system of record.
- Treat exported JSON files as sensitive and store them securely.
- The extension only runs after a direct user click on the active tab. It never auto-submits forms or attempts to bypass CAPTCHA, OTP, authentication or access controls.
- Vercel API routes validate lead consent and store leads only when Supabase environment variables and the schema are configured. Without configuration, the endpoint returns 503 and stores nothing.
- The records API verifies the Supabase access token and requires a trusted server-managed `app_metadata.role` of `admin` or `staff`.
- Never expose `SUPABASE_SERVICE_ROLE_KEY` to browser code or commit credentials.
- Before production use, complete the checklist in `PRODUCTION_READINESS.md`, including authentication UI, persistent dashboard data, rate limiting, retention/deletion controls, audit logging, secret management and a documented privacy notice.
- Do not collect passport scans, payment credentials or other highly sensitive data until an appropriately secured workflow exists.
