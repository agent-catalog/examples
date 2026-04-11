# Cursor walkthrough

Cursor is one of the 45+ harnesses supported by the vercel-labs/skills CLI. Skills install into Cursor's standard skill directory.

## Setup

In a Cursor terminal:

```bash
npm install @agent-catalog/sdk
```

## Discover and install

```bash
# Use a one-shot script or paste into Cursor's terminal
node -e "
import { fetchCatalog, installSkill, installMcp } from '@agent-catalog/sdk';

const catalog = await fetchCatalog('https://acme.example');
for (const skill of catalog.skills ?? []) {
  if (skill.pinned) await installSkill(skill);
}
console.log('Installed', catalog.skills?.length ?? 0, 'skills');
"
```

The vercel-labs/skills CLI auto-detects Cursor and installs to `.cursor/skills/` (project) or `~/.cursor/skills/` (global).

## MCPs

Cursor's MCP configuration lives in `.cursor/mcp.json`. The agent-catalog's `mcps[]` entries map directly to Cursor's MCP server definitions:

```json
{
  "mcpServers": {
    "acme-fs": {
      "command": "acme-mcp-fs",
      "args": ["--root", "${workspaceFolder}"]
    }
  }
}
```

## Authenticated calls

Cursor's agent runtime supports calling out to the SDK directly. Use `buildSignedRequest` inside `.cursor/rules/*.mdc` skill files or in the agent's bash tool. The pattern is identical to `generic.md`.
