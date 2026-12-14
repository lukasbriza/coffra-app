# 0032 – The web as a backend for frontend: its server holds the tokens

- **Status:** Accepted
- **Date:** 2026-12-14

## Context

ADR [0010](./0010-token-delivery-and-logout.md) hands the access and the refresh token to the client in a JSON body and
leaves the browser on a page of the identity provider after a logout, because there was no frontend. It names the point
to come back to: a web app that keeps the tokens in JavaScript exposes the refresh token, up to 30 days of access, to
any XSS.

The web is a Next.js app that calls the API only from its server. The browser has no token and no address of the API
today. The login, though, is a browser navigation that ends with the JSON of `GET /api/auth/callback` on the screen. A
mobile app comes later and needs the tokens in the body.

## Decision

- **The server of the web goes through the login of this API and keeps both tokens** in `HttpOnly` cookies of the web.
  The browser never sees a token; the web server sends the access token in `Authorization: Bearer`, like any client.
- **The identity provider redirects to the web.** `OIDC_REDIRECT_URI` is the callback of the web, whose server passes
  the query as received and the cookie with the login checks (0009) on to `GET /api/auth/callback`. The API takes the
  redirect URI from its configuration, never from the request, so the code exchange does not notice.
- **The contract of the API stays as 0010 has it:** tokens in the body, no session cookie set or read. The API does not
  know that its client is a web server.
- **A logout returns to the web.** `OIDC_POST_LOGOUT_REDIRECT_URI` is optional; when set, `endSessionUrl` carries it as
  `post_logout_redirect_uri`. It has to be registered at the client of the identity provider and be `https` in
  production.
- **Still no `id_token_hint`:** the ID token is not kept (0006), so the provider may ask the user to confirm the logout.

## Alternatives considered

- **Tokens in the JavaScript of the browser** (memory or `localStorage`) – nothing to build on the server, but an XSS
  takes the refresh token, and the browser would need CORS or a public address of the API.
- **The API sets the tokens in `HttpOnly` cookies itself** – two ways to deliver and to read a token (the mobile app
  needs the body), and every writing route of the API would need protection against CSRF.
- **The web as an OIDC client of its own** – a second client and a second place that validates ID tokens, and the API
  would have to accept tokens of the provider next to its own, against 0006.
- **The callback of the API redirects to the web with the tokens or a one-time code** – tokens in a URL end up in the
  history and in logs; a one-time code needs a store the API does not have for sessions.
- **`post_logout_redirect_uri` as a parameter of `POST /api/auth/logout`** – the provider checks it against its list
  anyway, but it would let a caller choose among the registered pages and widens the contract for one frontend.

## Consequences

- One running API serves the login of one frontend: it has one `OIDC_REDIRECT_URI`. With the callback of the web set, a
  login started at the API directly (Swagger, a script) ends on the web. A mobile app needs a redirect URI of its own
  and so a new decision.
- The web carries the duties of a session: `HttpOnly`, `Secure` and `SameSite` on its cookies, the refresh before the
  access token expires, the check of `Origin` on its logout.
- The cookies of the web reach the API when both share a host. The API ignores them, so a cookie alone never authorizes
  a request to it.
- **The rate limit sees the web server as one client.** The login routes allow 10 requests per minute and address
  together (0025), so all users of the web would share them. The web has to pass the address of its client in
  `X-Forwarded-For`, taken from a proxy it trusts, and `TRUST_PROXY_HOPS` has to count the hops on that path.
- A leaked cookie of the web is worth as much as the token in it. Nothing on the server can revoke it (0010).
- The redirect URI registered at the provider, `OIDC_REDIRECT_URI` and the callback route of the web change together.
