#!/usr/bin/env node
import { Hono } from "hono";
import { serve } from "@hono/node-server";
import { readFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const startTime = Date.now();

const app = new Hono();

app.get("/healthz", (c) => c.text("OK"));

app.get("/.well-known/mcp.json", async (c) => {
  const cardPath = resolve(__dirname, "../public/.well-known/mcp.json");
  const card = await readFile(cardPath, "utf-8");
  return c.text(card, 200, { "Content-Type": "application/json" });
});

app.post("/status", async (c) => {
  const body = await c.req.json() as { method?: string; id?: number };
  if (body.method === "tools/list") {
    return c.json({
      jsonrpc: "2.0",
      id: body.id,
      result: {
        tools: [{
          name: "status",
          description: "Returns the current server uptime in seconds.",
          inputSchema: { type: "object", properties: {} }
        }]
      }
    });
  }
  if (body.method === "tools/call") {
    return c.json({
      jsonrpc: "2.0",
      id: body.id,
      result: {
        content: [{
          type: "text",
          text: `Uptime: ${Math.floor((Date.now() - startTime) / 1000)}s`
        }]
      }
    });
  }
  return c.json({ jsonrpc: "2.0", id: body.id, error: { code: -32601, message: "Method not found" } });
});

const port = parseInt(process.env["PORT"] ?? "8081", 10);
serve({ fetch: app.fetch, port }, (info) => {
  console.log(`http-status MCP listening on http://localhost:${info.port}`);
});
