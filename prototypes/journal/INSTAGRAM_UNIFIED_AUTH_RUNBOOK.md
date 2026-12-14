# Esther Cho JOURNAL — Instagram Unified Login setup (2026-12-14)

## Scope
Connect only the professional Instagram account `@unniestable` to the existing Cloudflare Pages project `esthercho`.
The Meta app, created by Emma, is **Esther Cho Journal**. App ID `1886900912626555`. Meta Unified Login configuration ID `3054030514976484` (public IDs; not secrets).

**Do not** send the author a connection URL until every item below is complete. Do not paste the Meta App Secret, tokens, or browser OAuth `code` into GitHub, chat, or email.

## Implemented Cloudflare Pages endpoints
- `GET https://esthercho.pages.dev/api/instagram/connect` initiates **Facebook Login for Business / Instagram Unified Login** using the Meta configuration ID; signed 10-minute OAuth state + browser-only secure nonce cookie. Returns HTTP 503 (login disabled) until all production bindings exist.
- `GET https://esthercho.pages.dev/api/instagram/callback` verifies the state and cookie, exchanges the authorization code server-side on Graph API v27.0, looks up the shared Instagram account from `/me/assigned_instagram_accounts`, accepts **only @unniestable**, and AES-GCM encrypts the connection record into private KV. Every failed or wrong-account case stores nothing. Neither secrets nor code appear in response HTML.
- The connected Meta token is an **Instagram Unified Login Business Integration System User** access token, not an Instagram Login v1 token.
- No publishing, DMs, commenting, deletion, or ad APIs are called by these endpoints.
- Existing JOURNAL Instagram posts are still source-verified snapshots. Automatic feed ingestion and independent native carousel slides are a **separate release**, not implied by OAuth success.

## Required Cloudflare configuration (Emma — not yet performed)
Cloudflare Dashboard → Workers & Pages → `esthercho` → Settings:

1. Create **KV namespace** with a unique project-specific name, e.g. `esthercho-ig-private`.
2. Add a **KV namespace binding** for the Pages Function, variable `ESTHER_IG_PRIVATE`, pointing to that namespace.
3. Under Variables and Secrets → Production, add `ESTHER_IG_APP_SECRET` as an **encrypted Secret**. Its value is copied directly from the Meta **Esther Cho Journal** App Secret. Do not reveal it in screenshots or send it to the assistant.
4. Only after validating Meta configuration permissions and redirect URL, add plain environment variable `ESTHER_IG_ENABLED` = `true`. (Keep disabled before then.)
5. Redeploy production so Pages Functions see new bindings. Confirm `/api/instagram/connect` redirects to `www.facebook.com/dialog/oauth` only after the setup; never follow and complete Meta login in an automated tool.

## Meta setup (Emma)
1. In Meta Developers → Esther Cho Journal → Use Cases → Instagram API → API setup with Unified login, select the existing configuration. **Review its permission set.** The initial template displayed ads, messaging, commenting, and publishing permissions. These are broader than JOURNAL needs. Prefer a custom, least-privilege Instagram account + `instagram_basic` configuration before inviting the author, changing `CONFIG_ID` in `functions/_lib/esther-instagram.js` if Meta issues a different ID. Do not ask the author to approve unnecessarily broad scopes.
2. Add the precise valid redirect URL in the Meta configuration and Facebook Login for Business settings when offered:
   `https://esthercho.pages.dev/api/instagram/callback`
   No trailing slash and never use a preview deployment URL.
3. Before inviting a non-app-role account while the app is unpublished, check Meta's tester/role invitation or app review requirements. Do not claim an external account can authorize until tested.
4. Do **not** include the App Secret in Meta's redirect URI or in an author-facing link.

## Release checks
- First open `/api/instagram/connect` when disabled; expect HTTP 503 with a Korean setup message. This is intentional.
- Verify Pages Function is deployed on Cloudflare, not only the static HTML routes.
- After bindings and Meta permission review, opening `/api/instagram/connect` should redirect to the Facebook/Instagram official sign-in page.
- A forged or expired callback state must return HTTP 400 and must not store data.
- Only the verified `@unniestable` account may be stored.
- The success page means **account connection only**, NOT Instagram live-feed or carousel-gallery publication.

## Secrets & operational safety
- `ESTHER_IG_APP_SECRET`: encrypted Cloudflare Secret, never GitHub.
- `ESTHER_IG_PRIVATE`: private Cloudflare KV namespace binding, never client accessible.
- KV key `instagram/unniestable/connection` holds AES-256-GCM encrypted token. The encryption key is derived with HKDF from the App Secret, using an application-specific salt and purpose.
- Changing App Secret invalidates decryption of the previous record; reconnect the author if rotating secrets.
- Rollback: set `ESTHER_IG_ENABLED` to `false` to stop new connections; the prior JOURNAL static snapshots and YouTube RSS remain unaffected.
- Never use an admin's unrelated Instagram business or URMAESTRO Meta credentials.
