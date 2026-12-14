/** TEMPORARY Cloudflare Pages IG environment health check.
 * Emits only presence/type flags — never token, secret, account ID or KV data.
 * REMOVE immediately after diagnosing the 503 setup blocker.
 */
export async function onRequestGet({ env }) {
  const output = {
    enabled: env?.ESTHER_IG_ENABLED === "true",
    secretConfigured: typeof env?.ESTHER_IG_APP_SECRET === "string" && env.ESTHER_IG_APP_SECRET.length >= 12,
    kvBound: typeof env?.ESTHER_IG_PRIVATE?.put === "function"
  };
  return new Response(JSON.stringify(output), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
      "X-Content-Type-Options": "nosniff",
      "Access-Control-Allow-Origin": "https://esthercho.pages.dev"
    }
  });
}
