import {
  APP_ID, CALLBACK_URL, GRAPH_URL, TARGET_USERNAME, TOKEN_KEY,
  isReady, verifyState, reply, clearCookie, encryptForKv, graphGet,
} from "../../_lib/esther-instagram.js";

function result(text, status) {
  return reply(text, status, { "Set-Cookie": clearCookie() });
}

async function exchangeCode(code, secret) {
  const url = new URL(GRAPH_URL + "/oauth/access_token");
  url.searchParams.set("client_id", APP_ID);
  url.searchParams.set("client_secret", secret);
  url.searchParams.set("redirect_uri", CALLBACK_URL);
  url.searchParams.set("code", code);
  const response = await fetch(url.toString(), {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error("exchange_failed");
  const json = await response.json();
  if (!json || typeof json.access_token !== "string" || json.access_token.length < 20) {
    throw new Error("token_missing");
  }
  return json;
}

async function identifyAuthorAccount(token) {
  // Unified Login provides a Business Integration System User token.
  // /me represents that system user, NOT the Instagram account.
  const list = await graphGet("/me/assigned_instagram_accounts", token, {
    fields: "id,username", limit: "100",
  });
  const accounts = Array.isArray(list.data) ? list.data : [];
  for (const account of accounts.slice(0, 100)) {
    if (!account || typeof account.id !== "string" || !/^\d+$/.test(account.id)) continue;
    const username = typeof account.username === "string" ? account.username : "";
    if (username.toLowerCase() === TARGET_USERNAME) return { id: account.id, username };
    if (!username) {
      // Some Meta responses omit username on the assigned-account edge.
      try {
        const profile = await graphGet("/" + account.id, token, { fields: "id,username" });
        if (profile?.username?.toLowerCase() === TARGET_USERNAME && String(profile.id) === account.id) {
          return { id: account.id, username: profile.username };
        }
      } catch {
        // Ignore unresolvable assets. Never trust the browser's supplied identity.
      }
    }
  }
  return null;
}

/**
 * Callback accepts the Meta authorization code only after validating a
 * short-lived signed state AND the same browser's HttpOnly nonce cookie.
 * No error details, OAuth code, or access token ever appear in page HTML.
 */
export async function onRequestGet({ request, env }) {
  if (!isReady(env)) {
    return result("<h1>연결 준비 중입니다</h1><p>서버 보안 설정이 완료되지 않아 로그인을 마칠 수 없습니다. 홈페이지 관리자에게 알려주세요.</p>", 503);
  }
  const input = new URL(request.url);
  const state = input.searchParams.get("state");
  const validState = await verifyState(env.ESTHER_IG_APP_SECRET, state, request.headers.get("cookie"));
  if (!validState) {
    return result("<h1>연결을 다시 시작해 주세요</h1><p>보안을 위해 유효하지 않거나 시간이 지난 로그인 요청은 처리하지 않습니다.</p>", 400);
  }
  if (input.searchParams.has("error")) {
    return result("<h1>Instagram 연결이 취소되었습니다</h1><p>계정 정보가 홈페이지에 저장되지 않았습니다.</p>", 200);
  }
  const code = input.searchParams.get("code");
  if (typeof code !== "string" || code.length < 12 || code.length > 2048) {
    return result("<h1>연결 정보를 확인할 수 없습니다</h1><p>인증을 다시 시작해 주세요.</p>", 400);
  }

  try {
    const granted = await exchangeCode(code, env.ESTHER_IG_APP_SECRET);
    const account = await identifyAuthorAccount(granted.access_token);
    if (!account) {
      return result("<h1>작가 계정을 확인하지 못했습니다</h1><p>이 연결은 @unniestable 계정만 사용할 수 있습니다. Meta에서 올바른 Instagram 계정을 선택하고 권한을 승인해 주세요. 현재 로그인 정보는 저장하지 않았습니다.</p>", 403);
    }
    const tokenData = await encryptForKv(env.ESTHER_IG_APP_SECRET, {
      accessToken: granted.access_token,
      instagramAccountId: account.id,
      username: account.username,
      connectedAt: new Date().toISOString(),
      expiresIn: Number.isFinite(granted.expires_in) ? granted.expires_in : null,
      metaAppId: APP_ID,
    });
    await env.ESTHER_IG_PRIVATE.put(TOKEN_KEY, tokenData);
    return result("<h1>Instagram 연결이 확인되었습니다</h1><p><strong>@unniestable</strong> 계정 인증을 완료했습니다.</p><p>공개 게시물 자동 표시 여부는 홈페이지 운영자가 추가로 확인합니다. 계정 비밀번호나 인증번호를 전달하실 필요는 없습니다.</p>", 200);
  } catch {
    // Intentionally do not log tokens, codes, or upstream error bodies.
    return result("<h1>Instagram 연결을 마치지 못했습니다</h1><p>계정 정보를 저장하지 못했습니다. 홈페이지 관리자에게 연락해 주세요.</p>", 502);
  }
}
