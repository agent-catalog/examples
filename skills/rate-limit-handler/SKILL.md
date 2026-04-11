---
name: rate-limit-handler
description: Use this skill when the user receives a 429 Too Many Requests response from any Acme API, or when calls to the API are unexpectedly throttled.
---

# Rate Limit Handler

Use this skill when an Acme API call returns 429 or when the rate-limit headers indicate the user is approaching a limit.

## When to use

- An API call returns HTTP 429
- The `Retry-After`, `X-RateLimit-Remaining`, or `X-RateLimit-Reset` headers indicate throttling
- The user asks "why is the API slow" or "am I being rate limited"

## How to use

1. Fetch the rate-limit policy doc from the catalog: find the `docs` entry with `purpose: rate-limits`
2. Read the doc to understand the per-tier limits and retry semantics
3. Apply exponential backoff with the value of the `Retry-After` header (or 1s, 2s, 4s, 8s if absent)
4. After 5 backoff attempts, surface the issue to the user with a clear explanation of the current tier and how to upgrade

## Patterns

- **Exponential backoff:** wait `min(2^attempt, 60)` seconds, max 5 attempts
- **Honor Retry-After:** if present (in seconds), use it as the wait time instead of exponential
- **Distinguish 429 from 503:** 429 is intentional throttling, 503 is a server problem — handle differently

## What NOT to do

- Don't tight-loop on a 429. Always wait.
- Don't ignore Retry-After.
- Don't fail silently. The user should know if a request was throttled.
