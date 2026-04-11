# stdio-search example MCP

Minimal stdio MCP demonstrating the shape an MCP server takes when referenced from an agent-catalog `mcps[]` entry. Responds to `initialize`, `tools/list`, and `tools/call` with mock results.

## Build

```bash
pnpm --filter @agent-catalog-examples/mcp-stdio-search build
```

## Run

```bash
node dist/index.js
```

Then send JSON-RPC requests on stdin. See the agent-catalog spec for context.
