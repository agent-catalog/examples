#!/usr/bin/env node
import { Hono } from "hono";
import { serve } from "@hono/node-server";
import { readFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const app = new Hono();

app.get("/healthz", (c) => c.text("OK"));

app.get("/.well-known/agent-card.json", async (c) => {
  const cardPath = resolve(__dirname, "../public/.well-known/agent-card.json");
  const card = await readFile(cardPath, "utf-8");
  return c.text(card, 200, { "Content-Type": "application/json" });
});

app.post("/support", async (c) => {
  const body = await c.req.json() as { method?: string; id?: number; params?: { question?: string } };
  if (body.method === "answer-question") {
    const question = body.params?.question ?? "";
    return c.json({
      jsonrpc: "2.0",
      id: body.id,
      result: {
        answer: `Mock answer to: "${question}". For real support, please contact support@acme.example.`,
        escalate: false
      }
    });
  }
  return c.json({ jsonrpc: "2.0", id: body.id, error: { code: -32601, message: "Method not found" } });
});

const port = parseInt(process.env["PORT"] ?? "8082", 10);
serve({ fetch: app.fetch, port }, (info) => {
  console.log(`Acme Support A2A agent listening on http://localhost:${info.port}`);
});
