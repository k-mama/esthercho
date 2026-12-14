import {
  APP_ID, CONFIG_ID, CALLBACK_URL, COOKIE_NAME,
  createState, isReady, reply,
} from "../../_lib/esther-instagram.js";

/**
 * Only @unniestable may be connected and persisted at callback.
 * No token, app secret, or author password is ever sent to a visitor.
 * Publishing, DMs, and analytics are not performed by this route.
 */
export async function onRequestGet({ request, env }) {
  if (!isReady(env)) {
    return reply("<h1>Instagram 연결 준비 중</h1><p>안전한 연결을 위해 홈페이지 운영자가 서버 보안 설정을 마치는 중입니다. 아직 로그인을 시작하지 마세요.</p>", 503);
  }

  const { state, nonce } = await createState(env.ESTHER_IG_APP_SECRET);
  const login = new URL("https://www.facebook.com/dialog/oauth");
  login.searchParams.set("client_id", APP_ID);
  login.searchParams.set("config_id", CONFIG_ID);
  login.searchParams.set("redirect_uri", CALLBACK_URL);
  login.searchParams.set("response_type", "code");
  login.searchParams.set("override_default_response_type", "true");
  login.searchParams.set("state", state);

  return new Response(null, {
    status: 302,
    headers: {
      Location: login.toString(),
      "Set-Cookie": COOKIE_NAME + "=" + nonce + "; Path=/api/instagram/; Secure; HttpOnly; SameSite=Lax; Max-Age=600",
      "Cache-Control": "private, no-store, max-age=0",
      "Referrer-Policy": "no-referrer",
      "X-Robots-Tag": "noindex, nofollow",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
