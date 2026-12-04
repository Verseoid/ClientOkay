# ClientOkay — Plan

## Phase 0 — Validation (1–20 Dec 2026, no code)
150 agency contacts → 10 interviews → 3 paid concierge pilots (₹2,500/month for 3 brands, delivered by hand).
**Gate:** 2+ paid pilots. Fewer than 2 → stop.

## Build (after the gate, ~112 h, 8–9 weeks part-time)
| Component | Hours |
|---|---|
| Auth, workspace, brands | 8 |
| Drafts, media upload, calendar | 24 |
| Approval links, comments, status, reminders | 22 |
| Upload-Post integration and scheduled publishing | 14 |
| MCP server (6 tools) | 10 |
| Weekly report generation and email | 10 |
| Billing (Dodo Payments; INR option) | 10 |
| Testing, security review, deploy, monitoring | 14 |

Private beta in build week 4–5, first paid version week 6–7.

## Pricing hypothesis
Approvals only ₹249 / $5 per brand per month; approvals + auto-publish ₹499 / $9. Minimum 5 brands.
Blended ARPU ≈ $55/customer/month at ~10 brands; ~75% gross margin. $1K MRR ≈ 18 customers.

## Risks
| Risk | Mitigation |
|---|---|
| Thin differentiation vs SocialPilot, Planable, Vista Social | WhatsApp no-login approvals, MCP-native drafting, per-brand INR pricing |
| Posting API dependency | Upload-Post now; adapter interface so a second provider can be added |
| Platform rules on AI posting | Human approval on every post by design |
| Approval link leaks | Hashed, expiring, single-brand tokens; rate limits |
| Plateau in the hundreds of customers | Treat as a cash-flow business, not a unicorn |
