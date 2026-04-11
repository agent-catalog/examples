# example-a2a-agent

Minimal A2A agent demonstrating the shape that the agent-catalog `agents[]` collection points at. Publishes its own `/.well-known/agent-card.json` per the A2A spec.

## Build

```bash
pnpm --filter @agent-catalog-examples/a2a-support build
```

## Run

```bash
PORT=8082 pnpm --filter @agent-catalog-examples/a2a-support start
```

Then:
```bash
curl http://localhost:8082/.well-known/agent-card.json
curl -X POST http://localhost:8082/support -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"answer-question","params":{"question":"How do I reset my password?"}}'
```
