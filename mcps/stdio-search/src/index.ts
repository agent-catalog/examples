#!/usr/bin/env node
/**
 * Minimal example stdio MCP. Demonstrates the shape of an MCP server that
 * responds to JSON-RPC over stdio. Not a production MCP — returns mock results.
 */
import { createInterface } from "node:readline";

interface JsonRpcRequest {
  jsonrpc: "2.0";
  id?: number | string;
  method: string;
  params?: unknown;
}

const rl = createInterface({ input: process.stdin });

function send(response: object): void {
  process.stdout.write(JSON.stringify(response) + "\n");
}

rl.on("line", (line) => {
  let req: JsonRpcRequest;
  try {
    req = JSON.parse(line);
  } catch {
    return;
  }

  if (req.method === "initialize") {
    send({
      jsonrpc: "2.0",
      id: req.id,
      result: {
        protocolVersion: "2025-06-18",
        serverInfo: { name: "acme-mcp-fs", version: "0.0.0" },
        capabilities: { tools: {} }
      }
    });
    return;
  }

  if (req.method === "tools/list") {
    send({
      jsonrpc: "2.0",
      id: req.id,
      result: {
        tools: [{
          name: "search",
          description: "Search Acme's mock product catalog",
          inputSchema: {
            type: "object",
            properties: { query: { type: "string" } },
            required: ["query"]
          }
        }]
      }
    });
    return;
  }

  if (req.method === "tools/call") {
    const params = req.params as { name?: string; arguments?: { query?: string } };
    if (params?.name === "search") {
      const query = params.arguments?.query ?? "";
      send({
        jsonrpc: "2.0",
        id: req.id,
        result: {
          content: [{
            type: "text",
            text: `Mock results for "${query}": [Widget A, Widget B, Widget C]`
          }]
        }
      });
      return;
    }
  }

  send({
    jsonrpc: "2.0",
    id: req.id,
    error: { code: -32601, message: `Method not found: ${req.method}` }
  });
});
