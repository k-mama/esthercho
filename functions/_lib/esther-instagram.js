/**
 * Esther Cho JOURNAL — Instagram Unified Login server-only helpers.
 * Do not reuse this module in Next.js client code.
 * Public Meta app/config IDs are safe to commit. NEVER commit App Secret or tokens.
 */
export const APP_ID = "1886900912626555";
export const CONFIG_ID = "3054030514976484";
export const CALLBACK_URL = "https://esthercho.pages.dev/api/instagram/callback";
export const COOKIE_NAME = "esther_ig_oauth_nonce";
export const TARGET_USERNAME = "unniestable";
export const TOKEN_KEY = "instagram/unniestable/connection";
export const GRAPH_URL = "https://graph.facebook.com/v27.0";
const MAX_AGE_MS = 10 * 60 * 1000;

export function isReady(env) {
  return Boolean(
    env?.ESTHER_IG_ENABLED === "true" &&
    typeof env?.ESTHER_IG_APP_SECRET === "string" &&
    env.ESTHER_IG_APP_SECRET.trim().length > 0 &&
    typeof env?.ESTHER_IG_PRIVATE?.put === "function"
  );
}

export function reply(html, status = 200, extras = {}) {
  return new Response(`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Instagram 연결 · Esther Cho</title><style>body{margin:0;background:#f8f7f2;color:#183449;font-family:system-ui,-apple-system,"Malgun Gothic",sans-serif;min-height:100vh;display:grid;place-items:center}main{margin:24px;padding:36px;max-width:530px;background:white;border:1px solid #dde2df;border-radius:8px;line-height:1.9}h1{font-size:24px;font-weight:500}p{font-size:15px}a{color:#284d68;text-underline-offset:4px}</style></head><body><main>${html}<p><a href="/journal/">JOURNAL로 돌아가기</a></p></main></body></html>`, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store, max-age=0",
      "Referrer-Policy": "no-referrer",
      "X-Robots-Tag": "noindex, nofollow",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'",
      ...extras,
    },
  });
}

export function clearCookie() {
  return `${COOKIE_NAME}=; Path=/api/instagram/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;
}

function toBase64Url(bytes) {
  let raw = "";
  for (const byte of bytes) raw += String.fromCharCode(byte);
  return btoa(raw).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}

function fromBase64Url(encoded) {
  if (typeof encoded !== "string" || !/^[A-Za-z0-9_-]+$/.test(encoded)) return null;
  const padded = encoded.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(encoded.length / 4) * 4, "=");
  try {
    return Uint8Array.from(atob(padded), (c) => c.charCodeAt(0));
  } catch {
    return null;
  }
}

function equalBytes(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

async function hmac(secret, data) {
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"],
  );
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode("esther-instagram-oauth-v1|" + data)));
}

export async function createState(secret) {
  const nonce = toBase64Url(crypto.getRandomValues(new Uint8Array(32)));
  const payload = toBase64Url(new TextEncoder().encode(JSON.stringify({ nonce, time: Date.now() })));
  const signature = toBase64Url(await hmac(secret, payload));
  return { state: payload + "." + signature, nonce };
}

export async function verifyState(secret, state, cookieHeader) {
  if (typeof state !== "string" || state.length > 600) return false;
  const parts = state.split(".");
  if (parts.length !== 2) return false;
  const payloadBytes = fromBase64Url(parts[0]);
  const signature = fromBase64Url(parts[1]);
  if (!payloadBytes || !signature) return false;
  const expected = await hmac(secret, parts[0]);
  if (!equalBytes(expected, signature)) return false;
  let data;
  try { data = JSON.parse(new TextDecoder().decode(payloadBytes)); } catch { return false; }
  if (!data || typeof data.time !== "number" || !Number.isFinite(data.time) ||
      Date.now() - data.time > MAX_AGE_MS || data.time > Date.now() + 30_000) return false;
  const nonceCookie = (cookieHeader || "").split(";").map(x => x.trim()).find(x => x.startsWith(COOKIE_NAME + "="));
  const nonce = nonceCookie ? nonceCookie.slice(COOKIE_NAME.length + 1) : "";
  return /^[-_A-Za-z0-9]{40,50}$/.test(nonce) && nonce === data.nonce;
}

async function aesKey(secret) {
  const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), "HKDF", false, ["deriveKey"]);
  return crypto.subtle.deriveKey(
    {
      name: "HKDF", hash: "SHA-256",
      salt: new TextEncoder().encode("esther-cho-journal-instagram-" + APP_ID),
      info: new TextEncoder().encode("private-access-token-encryption-v1"),
    },
    material,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt"],
  );
}

export async function encryptForKv(secret, record) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await aesKey(secret);
  const ciphertext = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    new TextEncoder().encode(JSON.stringify(record)),
  );
  return JSON.stringify({
    version: 1,
    iv: toBase64Url(iv),
    ciphertext: toBase64Url(new Uint8Array(ciphertext)),
  });
}

export async function graphGet(path, token, params = {}) {
  const url = new URL(GRAPH_URL + path);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const response = await fetch(url, {
    headers: { Authorization: "Bearer " + token, Accept: "application/json" },
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error("graph_request_failed");
  const json = await response.json();
  if (!json || typeof json !== "object") throw new Error("graph_response_invalid");
  return json;
}
