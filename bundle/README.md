# Gold-standard example bundle

The canonical example for what an ideal agent-catalog v1 looks like. This YAML source demonstrates every entry type, both auth layers, cross-references, and best-practices description register.

## Build

From the repo root:

```bash
~/.npm-global/bin/pnpm --filter @agent-catalog/server build
node server/dist/cli.js build --source examples/bundle/agent-catalog.yaml --out-dir examples/bundle/dist
```

This produces `examples/bundle/dist/agent-catalog.json` (canonical wire format) and `examples/bundle/dist/agent-catalog.md` (markdown projection for model-native consumption).

## Serve

```bash
node server/dist/cli.js serve --source examples/bundle/agent-catalog.yaml --port 8080
```

Then `curl http://localhost:8080/.well-known/agent-catalog.json` to fetch the catalog, or `curl -H "Accept: text/markdown" http://localhost:8080/.well-known/agent-catalog.json` for the markdown projection.

## Verify

```bash
node server/dist/cli.js verify examples/bundle/agent-catalog.yaml
```

This validates the YAML source against the schema, checks cross-references, and reports the result.
