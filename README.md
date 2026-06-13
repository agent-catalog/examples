# agent-catalog examples

A complete reference deployment demonstrating every feature of agent-catalog v1. Covers all seven entry types, both auth layers, a runnable stdio MCP, a runnable HTTP MCP with an SEP-1649 card, a runnable A2A agent, three real SKILL.md skills, and per-harness consumption walkthroughs.

## What's in this repo

**`bundle/`** — the gold-standard catalog source. A single `agent-catalog.yaml` file that exercises every entry type, cross-references, both auth layers, and model-native description prose. Build it with the reference server to get the canonical JSON wire format and markdown projection.

**`mcps/stdio-search/`** — a runnable stdio MCP that searches a local SQLite index of the spec's own deliverables. Shows the `transport: stdio` entry shape and install instructions.

**`mcps/http-status/`** — a runnable HTTP MCP with its own `/.well-known/mcp.json` SEP-1649 server card. Shows the `transport: http` entry shape and the `card` pointer pattern.

**`agents/example-a2a-agent/`** — a runnable A2A agent with a real `agent-card.json`. Shows how the catalog's `agents[]` entry type relates to the A2A spec and why the two `skills` fields (A2A RPC operations vs catalog SKILL.md packs) are unrelated.

**`skills/`** — three real, tested SKILL.md skills:
- `billing-helper` — looks up invoices and payment methods
- `rate-limit-handler` — handles 429 responses from any Acme API
- `oauth-bootstrap` — walks through the OAuth flow for first-time authorization

**`harness-walkthroughs/`** — end-to-end consumption guides for five agent harnesses. Each covers: fetch catalog → install skills → install stdio MCP → call an API with Web Bot Auth signing and OAuth authorization.
- `claude-code.md`
- `cursor.md`
- `codex.md`
- `opencode.md`
- `openclaw.md`
- `generic.md` — the baseline; other walkthroughs override harness-specific steps

## Using the bundle

Build the gold-standard catalog (requires the server repo):

```bash
npx agent-catalog build --source bundle/agent-catalog.yaml --out-dir bundle/dist
```

Serve it locally:

```bash
npx agent-catalog serve --source bundle/agent-catalog.yaml --port 8080
```

Verify any live catalog:

```bash
npx agent-catalog verify https://example.com
```

## Related repos

- [agent-catalog/spec](https://github.com/agent-catalog/spec) — the normative specification and JSON Schema
- [agent-catalog/server](https://github.com/agent-catalog/server) — reference server and CLI
- [agent-catalog/sdk-typescript](https://github.com/agent-catalog/sdk-typescript) — TypeScript consumer SDK
- [agent-catalog/sdk-python](https://github.com/agent-catalog/sdk-python) — Python consumer SDK
- [agent-catalog/meta-skills](https://github.com/agent-catalog/meta-skills) — SKILL.md authoring suite
