# OpenClaw walkthrough

OpenClaw can consume an agent-catalog through the SDK, then use OpenClaw-native commands for skills and plugins. Use the catalog for discovery and validation data; use OpenClaw for the actual install and runtime inspection.

## Setup

```bash
npm install @agent-catalog/sdk
```

## Discover

```ts
import { fetchCatalog } from "@agent-catalog/sdk";

const catalog = await fetchCatalog("https://acme.example", { useLinkHeader: true });
```

The SDK validates the catalog response before OpenClaw acts on any entries. Keep the fetched catalog as read-only metadata and let OpenClaw handle local install state.

## Skills

OpenClaw installs skills from ClawHub slugs, Git repositories, or local directories. Git and local installs expect `SKILL.md` at the source root.

The Acme bundle shows a vercel-labs/skills-style nested source:

```yaml
source: acmecorp/agent-skills/tree/abc123def456/skills/billing-helper
```

For OpenClaw, install a Git or local source whose root is the skill directory, or mirror the skill into an OpenClaw-ready root before installing:

```bash
openclaw skills install git:acmecorp/billing-helper-skill@abc123def456 --as billing-helper
openclaw skills info billing-helper --json
openclaw skills check --json
```

If the catalog entry is not pinned, review the source and pin it before installing in a durable workspace.

## MCPs

The catalog gives OpenClaw the MCP transport, command, args, install hints, and HTTP or SSE URLs. Use those fields to create the matching OpenClaw MCP configuration.

For stdio entries, install the package listed in the entry's `install` map first, then configure the command and args from the catalog:

```yaml
transport: stdio
command: acme-mcp-fs
args:
  - --root
  - /workspace
install:
  npm: "@acme/mcp-filesystem@^1.2.0"
```

For HTTP and SSE entries, configure the remote URL from the catalog and apply the referenced auth requirements before connecting.

## Plugins

agent-catalog v1 does not define a dedicated OpenClaw plugin entry type. When a publisher exposes an OpenClaw plugin through a docs or SDK entry, treat that entry as install guidance and use OpenClaw's plugin CLI:

```bash
openclaw plugins install npm:@acme/openclaw-plugin
openclaw plugins inspect acme-plugin --runtime --json
```

Use `npm:`, `clawhub:`, `git:`, or `npm-pack:` prefixes when the catalog or publisher docs specify the source. Prefer pinned versions or explicit refs for reproducible installs.

## Authentication

Use the same identity and authorization data as `generic.md`:

1. Read `requires.identity` and `requires.authorization` from the catalog entry.
2. Resolve the referenced entries under `auth.identity[]` and `auth.authorization[]`.
3. Publish your own Web Bot Auth identity when the publisher requires it.
4. Complete OAuth or API-key setup outside the catalog file.
5. Keep secrets in OpenClaw config, environment variables, or the relevant secret store. Do not write credentials into catalog manifests, skill files, plugin docs, or examples.

## Documentation

Use `docs[]` entries for OpenClaw context ingestion:

```ts
import { fetchDoc } from "@agent-catalog/sdk";

for (const doc of catalog.docs ?? []) {
  if ((doc.tokens ?? 0) > 5000) continue;
  const result = await fetchDoc(doc);
  // Add result.content to OpenClaw context according to your workspace policy.
}
```

Fetch only the docs needed for the current task and keep token-budget guards in place.
