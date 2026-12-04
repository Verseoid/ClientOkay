# Architecture — ClientOkay

## 1. Shape
```
Agency user ──► Next.js app (UI + API)          Agency's Claude/ChatGPT ──► /mcp (MCP server)
                     │                                                      │
                     ▼                                                      ▼
                 Postgres (Drizzle) ◄──── pg-boss worker: reminders, scheduled publish, weekly reports
                     │                                     │
Client phone ──► /a/:token (public approval page)          ├──► Upload-Post API (publish) ──► webhook back
                                                           └──► Email API (approval links, reports)
```

## 2. Schema
`agencies(id, name, country, plan, brand_quota)` · `users(id, agency_id, email, role)` · `brands(id, agency_id, name, client_email, client_whatsapp, uploadpost_profile_id, tz)` · `posts(id, brand_id, caption, media_keys[], networks[], scheduled_at, status, version)` · `approval_batches(id, brand_id, token_hash, expires_at, status, sent_at)` · `approval_events(id, batch_id, post_id, action, comment, actor_label, created_at)` · `publish_jobs(id, post_id, provider_job_id, status, attempts, last_error)` · `reports(id, brand_id, period, payload, sent_at)` · `api_keys(id, agency_id, hash, scopes)` · `subscriptions(id, agency_id, provider, status, brands)`.

Post status: `draft → pending_approval → approved | changes_requested → scheduled → published | failed`.

## 3. API
`POST/GET /api/brands` · `POST /api/posts`, `PATCH /api/posts/:id`, `GET /api/posts?brand&month` · `POST /api/approval-batches` (returns link) · `GET /a/:token`, `POST /a/:token/actions` · `POST /api/posts/:id/schedule` · `POST /api/webhooks/uploadpost` · `POST /api/webhooks/billing` · `GET /api/reports/:brand?period` · `/mcp`.

## 4. MCP tools
| Tool | Input | Output |
|---|---|---|
| `list_brands` | — | brands with pending counts |
| `create_drafts` | brand_id, posts[] (caption, date, networks, media_urls) | draft IDs |
| `send_for_approval` | brand_id, month | approval link + WhatsApp click-to-chat URL |
| `get_approval_status` | brand_id, month | per-post status + comments |
| `schedule_approved` | brand_id, month | scheduled count |
| `get_report` | brand_id, period | report summary |
Auth: per-agency API key (hashed), scopes `drafts:write`, `approvals:send`, `publish`.

## 5. Security
Hashed expiring tokens, `agency_id` enforced in every query, rate limits on `/a/*`, signed webhooks, no platform OAuth tokens stored, human review of auth and isolation before the first paying customer.

## 6. Costs per brand per month
Publishing ≈ $2 (Upload-Post), AI summary ≈ $0.05 (Haiku-class), payment fees 4.5–6% + fixed.
