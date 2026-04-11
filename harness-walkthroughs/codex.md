# Codex CLI walkthrough

Codex CLI (OpenAI's agent CLI) supports the SKILL.md format via the vercel-labs/skills CLI. Skills install to `~/.codex/skills/`.

## Setup

```bash
npm install @agent-catalog/sdk
```

## Discover

```ts
import { fetchCatalog } from "@agent-catalog/sdk";
const catalog = await fetchCatalog("https://acme.example");
```

## Install skills

```bash
npx skills add acmecorp/agent-skills/tree/abc123def456/skills/billing-helper -y -a codex
```

The `-a codex` flag tells the skills CLI to install only into Codex's directory (omit it to install into all detected harnesses).

## MCPs

Codex CLI has its own MCP configuration mechanism — consult Codex docs for the current schema. The catalog gives you everything Codex needs (transport, command/url, install commands).

## Authentication

Same pattern as `generic.md`. Codex CLI runs in a Node environment and can use the SDK directly.
