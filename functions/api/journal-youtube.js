/**
 * Cloudflare Pages Function: verified, server-side YouTube feed proxy.
 * This is a public-only read path; no API key, personal data, or user token.
 * The channel ID is fixed to Sung Yeon Cho | Books and cannot be supplied
 * via a query parameter. Cache at the edge for 20 minutes.
 */
const CHANNEL_ID = "UCADXp29KB_pwZhYoCbjBGrQ";
const FEED_URL = "https://www.youtube.com/feeds/videos.xml?channel_id=" + CHANNEL_ID;
const MAX_FEED_BYTES = 250000;
const CACHE_SECONDS = 1200;

function decodeXml(value) {
  return value
    .replace(/&#x([0-9a-fA-F]+);/g, (_, x) => String.fromCodePoint(Number.parseInt(x, 16)))
    .replace(/&#([0-9]+);/g, (_, x) => String.fromCodePoint(Number.parseInt(x, 10)))
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

function field(xml, tag) {
  const match = xml.match(new RegExp("<" + tag.replace(/:/g, "\\:") + "(?:\\s[^>]*)?>([\\s\\S]*?)<\\/" + tag.replace(/:/g, "\\:") + ">"));
  return match ? decodeXml(match[1]).trim() : "";
}

function parseUploads(xml) {
  const posts = [];
  for (const [, entry] of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    const videoId = field(entry, "yt:videoId");
    const title = field(entry, "title");
    const publishedAt = field(entry, "published");
    if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) continue;
    if (!title || title.length > 300 || !/^\d{4}-\d\d-\d\dT/.test(publishedAt) || Number.isNaN(Date.parse(publishedAt))) continue;
    posts.push({
      source: "youtube",
      sourceId: videoId,
      permalink: "https://www.youtube.com/watch?v=" + videoId,
      publishedAt: new Date(publishedAt).toISOString(),
      excerpt: title,
      contentType: "video"
    });
    if (posts.length === 8) break;
  }
  return posts;
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": status === 200 ? "public, max-age=300, s-maxage=" + CACHE_SECONDS : "no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}

export async function onRequestGet(context) {
  const request = context.request;
  const cacheKey = new Request(new URL("/api/journal-youtube", request.url).toString(), { method: "GET" });
  const cache = caches.default;
  const cached = await cache.match(cacheKey);
  if (cached) return cached;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);
    let upstream;
    try {
      upstream = await fetch(FEED_URL, { headers: { "Accept": "application/atom+xml, application/xml" }, signal: controller.signal });
    } finally {
      clearTimeout(timeout);
    }
    if (!upstream.ok || Number(upstream.headers.get("content-length") || 0) > MAX_FEED_BYTES) throw new Error("youtube_feed_unavailable");
    const xml = await upstream.text();
    if (xml.length > MAX_FEED_BYTES || !xml.includes("<feed") || !xml.includes(CHANNEL_ID)) throw new Error("youtube_feed_invalid");
    const posts = parseUploads(xml);
    if (!posts.length) throw new Error("youtube_feed_empty");
    const response = json({ source: "youtube", channelId: CHANNEL_ID, posts });
    context.waitUntil(cache.put(cacheKey, response.clone()));
    return response;
  } catch {
    return json({ source: "youtube", channelId: CHANNEL_ID, posts: [], error: "feed_temporarily_unavailable" }, 502);
  }
}
