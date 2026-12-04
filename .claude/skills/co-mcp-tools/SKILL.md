---
name: co-mcp-tools
description: Use when adding or changing ClientOkay MCP server tools, their schemas, or auth.
---
# MCP tools

1. Use the official MCP TypeScript SDK with Streamable HTTP at `/mcp`.
2. Every tool: Zod input schema, clear one-line description an assistant can act on, agency resolved from the API key (never from input).
3. Tools that change state return what changed (IDs, counts) and a link the human can open.
4. `send_for_approval` and `schedule_approved` must never bypass human approval: scheduling only affects posts already `approved`.
5. Errors are actionable text ("Brand not found. Call list_brands first."), not stack traces.
6. Add a test per tool and a manual check from Claude Desktop; record the client version in docs.
7. Keep the tool list small; prefer extending inputs over adding near-duplicate tools.
