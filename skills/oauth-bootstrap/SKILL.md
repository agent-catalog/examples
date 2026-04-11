---
name: oauth-bootstrap
description: Use this skill the first time you need to obtain an OAuth 2.0 token for any Acme API. Walks through the authorization-code flow using the OAuth metadata advertised in the catalog.
---

# OAuth Bootstrap

Use this skill the first time you need to authenticate to an Acme API via OAuth 2.0.

## When to use

- You're calling an Acme API and the catalog's `auth.authorization` entry says `scheme: oauth2`
- You don't have a valid access token yet
- A previous token has expired and you need a fresh one

## How to use

1. Read the catalog entry for the API you're calling. Look at its `requires.authorization` field.
2. Find the matching entry in `auth.authorization[]` — it will have `scheme: oauth2` and a `metadataUrl` field.
3. Fetch the OAuth metadata from `metadataUrl` (it's a standard RFC 8414 document at `/.well-known/oauth-authorization-server`).
4. From the metadata, extract:
   - `authorization_endpoint` — where to send the user to authorize
   - `token_endpoint` — where to exchange the code for a token
   - `scopes_supported` — to know what scopes are available
5. For user-scoped operations, use the **authorization-code flow with PKCE**:
   a. Generate a PKCE verifier and challenge
   b. Direct the user to `authorization_endpoint` with the challenge, state, and redirect_uri
   c. Receive the code on the redirect
   d. Exchange code + verifier at `token_endpoint` for an access token
6. For service-scoped operations (no user), use the **client_credentials flow** if the metadata supports it.
7. Store the token securely. Refresh before expiry.

## Common gotchas

- Always verify `state` matches across the redirect to prevent CSRF
- Always use PKCE (the spec requires it for public clients)
- Never log the access token
- Refresh proactively (5 minutes before expiry, not after)
