# http-status example MCP

Minimal HTTP MCP demonstrating the shape used in `mcps[]` with `transport: http` and a SEP-1649 server card. The card is published at `/.well-known/mcp.json`; the JSON-RPC tools/list and tools/call endpoints are at `/status`.

## Build

```bash
pnpm --filter @agent-catalog-examples/mcp-http-status build
```

## Run

```bash
PORT=8081 pnpm --filter @agent-catalog-examples/mcp-http-status start
```

Then:
```bash
curl http://localhost:8081/.well-known/mcp.json
curl -X POST http://localhost:8081/status -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```
