# Security and privacy

- Applicant records are stored in browser local storage in the current web app.
- Treat exported JSON files as sensitive and store them securely.
- The extension only runs after a direct user click on the active tab.
- It never auto-submits forms or attempts to bypass CAPTCHA, OTP, authentication or access controls.
- The API lead endpoint validates explicit consent but intentionally does not persist submitted data.
- Before production use, add authentication, authorization, encrypted persistence, retention/deletion controls, audit logging, CSRF protections where applicable, strict CORS allowlists, secret management and a documented privacy notice.
- Do not collect passport scans, payment credentials or other highly sensitive data until an appropriate secure workflow exists.
