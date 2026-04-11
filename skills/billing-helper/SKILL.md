---
name: billing-helper
description: Use this skill when the user asks to look up an Acme invoice, check a payment status, or update a payment method via the Acme Billing API.
---

# Billing Helper

Use this skill when the user wants to interact with billing data on an Acme-style API exposed via the agent-catalog `apis` collection.

## When to use

- The user asks "what's my latest invoice" or "show invoices from October"
- The user asks to update a payment method or view current billing details
- The user receives a billing-related error and asks for help understanding it

## How to use

1. Fetch the catalog at `https://acme.example/.well-known/agent-catalog.json`
2. Find the API entry with `id: billing-api` (format: openapi)
3. Read the OpenAPI spec at the entry's `url` to discover available operations
4. Identify the auth requirements via the entry's `requires` field — typically you'll need both Web Bot Auth identity and OAuth 2.0 user-scoped authorization
5. Use the OAuth metadata at `/.well-known/oauth-authorization-server` to obtain a token with the right scopes
6. Call the operation, signing the request with your Web Bot Auth keypair if the catalog requires it

## Common patterns

- **List recent invoices:** GET /v1/invoices?limit=10
- **Get one invoice:** GET /v1/invoices/{invoice_id}
- **Update payment method:** POST /v1/payment-methods (body: tokenized card details)

## Error handling

- 401: token expired — refresh via OAuth
- 403: scope mismatch — check the OAuth metadata for the required scope
- 404: invoice not found — confirm the user has access to the invoice

Always present billing data clearly. Never log full card numbers.
