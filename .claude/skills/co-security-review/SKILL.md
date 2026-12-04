---
name: co-security-review
description: Use before finishing any ClientOkay change touching auth, approval tokens, public routes, webhooks, API keys or billing.
---
# Security review

Report PASS / FAIL / N/A with file:line evidence.
1. Every DB query in the change filters by `agency_id` (or goes through a scoped repository).
2. Cross-tenant test exists: agency A's user/key/token cannot read or change agency B's data.
3. Approval tokens: ≥32 random bytes, only hash stored, expiry enforced, scoped to one batch, revocable.
4. Public routes (`/a/*`) are rate limited and leak nothing when the token is wrong or expired.
5. Webhooks verify signatures and are idempotent.
6. API keys are hashed, scoped, and shown once.
7. No secrets, tokens or client contact details in logs.
8. Unapproved posts cannot reach `schedule` through any path (UI, API, MCP).
9. Billing webhook changes plan state only after signature check.
Any FAIL blocks the change.
