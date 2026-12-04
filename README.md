# ClientOkay

An approval and reporting workspace for small social-media agencies. Agencies draft posts in their own Claude or ChatGPT (via our MCP server) or in the web UI. Clients approve from a no-login WhatsApp or email link. Approved posts publish through a white-label posting API, and a weekly client report is sent automatically.

**Status:** validation (December 2026). Sell 3 paid concierge pilots before writing production code. Drop it if fewer than 2 agencies pay after 150 contacts.

Source: Startup Intelligence report 1, section 16 (`../report1.pdf`).

## Documents
| File | What it is |
|---|---|
| [PLAN.md](PLAN.md) | Validation gate, build phases, pricing, risks |
| [MVP.md](MVP.md) | MVP scope, non-goals, acceptance criteria |
| [docs/architecture.md](docs/architecture.md) | Stack, schema, API, MCP tools, security |
| [CLAUDE.md](CLAUDE.md) | Rules for Claude Code in this repo |
| `leads/` | Agency lead list (PDF + CSV) |
| `.claude/skills/` | `co-agency-outreach`, `co-mcp-tools`, `co-security-review` |

Check the name for trademark clashes before using it publicly.
