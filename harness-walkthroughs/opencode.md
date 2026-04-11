# OpenCode walkthrough

OpenCode is one of the supported harnesses for the vercel-labs/skills CLI. Skills install to `.agents/skills/` (project) or `~/.config/opencode/skills/` (global).

## Setup

```bash
npm install @agent-catalog/sdk
```

## Discover and install

```ts
import { fetchCatalog, installSkill } from "@agent-catalog/sdk";

const catalog = await fetchCatalog("https://acme.example");
for (const skill of catalog.skills ?? []) {
  if (skill.pinned) {
    await installSkill(skill);
  }
}
```

The vercel-labs/skills CLI's auto-detection picks up OpenCode and installs into the right path.

## MCPs

OpenCode's MCP integration uses the `.agents/mcp.json` configuration file. Map catalog `mcps[]` entries to its schema directly.

## Authentication

Same as `generic.md` — use `buildSignedRequest` from the SDK inside OpenCode skill scripts.
