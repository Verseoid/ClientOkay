# ClientOkay — MVP Contract

The MVP proves an agency can go from drafts to client-approved, scheduled posts and a client report without WhatsApp chasing.

## In scope
| Area | Behavior |
|---|---|
| Workspace | Agency, users (owner/member), brands with client email + WhatsApp number |
| Drafts | Caption, media, networks (Instagram, Facebook, LinkedIn), date; month calendar view |
| Approvals | Batch link per brand per month; approve / comment / request change per post; expiry; reminders |
| Publishing | Approved posts scheduled via Upload-Post; status via webhook |
| MCP | `list_brands`, `create_drafts`, `send_for_approval`, `get_approval_status`, `schedule_approved`, `get_report` |
| Reports | Weekly email per brand: posts published, approvals turnaround, pending items, short AI summary |
| Billing | Per-brand subscription via Dodo Payments |

## Out of scope (v1)
Direct platform integrations and app reviews, DM/comment inbox, X support, AI image generation, analytics dashboards, mobile apps, complex roles, custom domains.

## Acceptance criteria
| # | Test |
|---|---|
| A1 | A client can approve 20 posts from one link on a phone in under 2 minutes, no account |
| A2 | Expired or revoked links show a friendly error and expose no data |
| A3 | A token for brand A can never read or act on brand B (test) |
| A4 | Only `approved` posts can be scheduled; editing an approved post resets it to `pending` |
| A5 | Every approval action is logged with time and actor label |
| A6 | Publishing failures retry 3 times, then notify the agency |
| A7 | Each MCP tool works from Claude Desktop against a test workspace |
| A8 | Weekly report sends on schedule and matches the database counts |
