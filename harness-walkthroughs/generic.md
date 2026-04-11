# Generic harness walkthrough

How to consume an agent-catalog from any agent harness, using `@agent-catalog/sdk` (TypeScript) or `agent-catalog` (Python). This is the baseline; per-harness walkthroughs (claude-code.md, cursor.md, codex.md, opencode.md) override specific steps with harness-native APIs.

## Step 1: Discover the catalog

```ts
import { fetchCatalog } from "@agent-catalog/sdk";

const catalog = await fetchCatalog("https://acme.example", { useLinkHeader: true });
console.log(`Acme exposes ${catalog.apis?.length ?? 0} APIs, ${catalog.mcps?.length ?? 0} MCPs, ${catalog.agents?.length ?? 0} A2A agents, ${catalog.skills?.length ?? 0} skills`);
```

The SDK validates the catalog against the schema and rejects anything that fails. Cross-references are checked. Non-HTTPS origins are refused.

## Step 2: Install the skills

```ts
import { installSkill } from "@agent-catalog/sdk";

for (const skill of catalog.skills ?? []) {
  if (!skill.pinned) {
    console.warn(`Skipping unpinned skill ${skill.id} (use refuseUnpinned: false to install)`);
    continue;
  }
  await installSkill(skill);
}
```

`installSkill` shells out to `npx skills add <source> -y`, which is the canonical installer for SKILL.md skills across all 45+ supported agent harnesses.

## Step 3: Install / connect to MCPs

```ts
import { installMcp } from "@agent-catalog/sdk";

for (const mcp of catalog.mcps ?? []) {
  const result = await installMcp(mcp);
  if (result.connection.kind === "http" || result.connection.kind === "sse") {
    console.log(`MCP ${mcp.id} reachable at ${result.connection.url}`);
  } else if (result.connection.kind === "stdio") {
    console.log(`MCP ${mcp.id} runs as: ${result.connection.command} ${result.connection.args.join(" ")}`);
    if (result.installInstructions) {
      console.log(`Install: ${JSON.stringify(result.installInstructions)}`);
    }
  }
}
```

The SDK does NOT actually start MCP processes — that's the harness's job. It returns connection details so the harness can wire them up.

## Step 4: Authenticate

For an `apis` entry that requires `identity: web-bot-auth-main` and `authorization: oauth-main`:

1. Generate a Web Bot Auth keypair (Ed25519 recommended) and publish it at your own `/.well-known/web-bot-auth`. The catalog tells you the expected `keyDirectoryUrl` of the publisher, but YOUR key is published at YOUR origin.
2. Look up the OAuth metadata from `auth.authorization[id="oauth-main"].metadataUrl`.
3. Run the authorization-code flow with PKCE to obtain an access token.
4. Sign each request with `buildSignedRequest` from the SDK and attach the OAuth bearer token.

```ts
import { buildSignedRequest } from "@agent-catalog/sdk";
import { sign as ed25519Sign } from "node:crypto"; // or use a Web Crypto wrapper

const signed = await buildSignedRequest({
  url: "https://acme.example/v1/invoices/inv_123",
  method: "GET",
  keyId: "your-key-id",
  signatureAgent: "https://your-agent.example",
  sign: async (canonical) => {
    // ed25519 sign the canonical request bytes; return base64-encoded signature
    return Buffer.from(ed25519Sign(null, Buffer.from(canonical), yourPrivateKey)).toString("base64");
  }
});

const response = await fetch(signed.url, {
  method: signed.method,
  headers: { ...signed.headers, Authorization: `Bearer ${oauthToken}` }
});
```

## Step 5: Ingest documentation

```ts
import { fetchDoc } from "@agent-catalog/sdk";

for (const doc of catalog.docs ?? []) {
  if ((doc.tokens ?? 0) > 5000) continue; // budget guard
  const result = await fetchDoc(doc);
  // Add result.content to the agent's context with awareness of result.tokens
}
```

That's the full pattern. Subsequent walkthroughs (claude-code.md, etc.) replace specific steps with harness-native APIs.
