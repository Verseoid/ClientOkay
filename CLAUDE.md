# CLAUDE.md — ClientOkay

Approval + reporting workspace for small social-media agencies. Clients approve from no-login links; posts publish through Upload-Post.

Read first: [PLAN.md](PLAN.md), [MVP.md](MVP.md), [docs/architecture.md](docs/architecture.md).

## Working rules
- Do not start production code before the validation gate in PLAN.md passes.
- Stack: Next.js + TypeScript, Postgres + Drizzle, pg-boss for jobs, official MCP TypeScript SDK (Streamable HTTP), Dodo Payments, Vitest + Playwright. Host on a VPS/Docker or Cloudflare, not Vercel Hobby (non-commercial only).
- Every query is scoped by `agency_id`. Write the isolation test with the feature.
- Approval tokens: random 32 bytes, store only the hash, expire, scoped to one approval batch.
- Never store platform OAuth tokens; Upload-Post holds them.
- Posts publish only after human approval. No auto-publish of unapproved content, ever.
- Run `co-security-review` before any change to auth, tokens, public routes or billing.
- Never read `.env*` or credentials.

## Skills
- `co-agency-outreach` — writing and logging outreach to agencies.
- `co-mcp-tools` — designing or changing the MCP tools.
- `co-security-review` — checklist for auth, tokens and tenant isolation.
