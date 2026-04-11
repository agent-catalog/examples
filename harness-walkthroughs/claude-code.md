# Claude Code walkthrough

How to consume an agent-catalog from Claude Code. Plus the harness-specific notes — Claude Code is one of the 45+ harnesses supported by the vercel-labs/skills CLI, so SKILL.md skills install seamlessly into `~/.claude/skills/` and `.claude/skills/`.

## Setup

In a Claude Code session, install the SDK:

```bash
npm install @agent-catalog/sdk
```

## Discover the catalog

Use the SDK directly. Claude Code's tool surface (file editing, bash, etc.) doesn't include built-in HTTP, so the SDK is the right entry point.

```ts
import { fetchCatalog } from "@agent-catalog/sdk";

const catalog = await fetchCatalog("https://acme.example", { useLinkHeader: true });
```

## Install skills

This is where Claude Code shines. The vercel-labs/skills CLI installs skills directly into Claude Code's own skill directories — no additional configuration needed.

```bash
# After fetching the catalog, install each skill via the vercel-labs/skills CLI:
npx skills add acmecorp/agent-skills/tree/abc123def456/skills/billing-helper -y
npx skills add acmecorp/agent-skills/tree/abc123def456/skills/rate-limit-handler -y
npx skills add acmecorp/agent-skills/tree/abc123def456/skills/oauth-bootstrap -y
```

After installation, the skills are available in Claude Code's skill picker. Their `description` fields drive when Claude Code's autonomous skill activation chooses them.

## Install MCPs

For stdio MCPs, add them to your `~/.claude.json` `mcpServers` map. The catalog gives you the command and install instructions:

```json
{
  "mcpServers": {
    "acme-fs": {
      "command": "acme-mcp-fs",
      "args": ["--root", "/workspace"]
    }
  }
}
```

For HTTP MCPs (the catalog's `transport: http` entries), add them as `httpServers` in the same file (or follow Claude Code's current HTTP MCP convention).

## Make an authenticated call

Claude Code agents can use the `buildSignedRequest` helper directly inside skill scripts or via the bash tool. See `generic.md` for the full pattern.

## Tips for Claude Code

- The catalog's `description` and `whenToUse` fields are written in model-native register specifically so Claude Code's skill activation logic can match them effectively.
- Use `installSkill` from the SDK with `refuseUnpinned: true` for production. Unpinned skills can change between sessions.
- Claude Code respects the Best Practices style guide — write your own catalog descriptions in the same register.
