/**
 * Stable, text-first contract for authorized public social posts.
 *
 * Static Instagram entries are verified, dated source snapshots. The YouTube
 * entries are a fallback for the public RSS feed. NEVER invent posts, dates,
 * captions, or author quotations to fill the JOURNAL.
 *
 * A future importer should write validated, deduplicated public records here
 * (or to a build-time JSON file) before the static Next.js export.
 */
export type JournalSource = "authorInstagram" | "personalInstagram" | "youtube";

export type JournalPost = {
  source: JournalSource;
  sourceId: string;
  permalink: string;
  publishedAt: string; // original ISO-8601 timestamp, not the sync time
  excerpt: string; // excerpt from the verified public caption, or empty when unavailable (UI uses a neutral label)
  contentType: "image" | "carousel" | "video";
  // Only optimized local /media/journal/ paths, never uncontrolled remote images.
  localPreview?: string;
  previewAlt?: string;
};

/**
 * Source-verified public posts retrieved on 2026-12-14.
 * Instagram entries are dated snapshots. They do not claim live Instagram
 * synchronization until the author authorizes the professional-account API.
 * YouTube may be enhanced by the same-origin Pages Function.
 */
export const journalPosts: readonly JournalPost[] = [
  {
    source: "authorInstagram", sourceId: "Dg7Aj-IyvDY",
    permalink: "https://www.instagram.com/reel/Dg7Aj-IyvDY/",
    publishedAt: "2026-12-14T08:19:30.000Z",
    excerpt: "I trust God, but apparently, I still want to be the supervisor.",
    contentType: "video",
  },
  {
    source: "personalInstagram", sourceId: "Dg59dSgzXu3",
    permalink: "https://www.instagram.com/reel/Dg59dSgzXu3/",
    publishedAt: "2026-12-14T08:12:14.000Z",
    excerpt: "I trust God, but apparently, I still want to be the supervisor.",
    contentType: "video",
  },
  {
    source: "youtube", sourceId: "LcAA3PCR0No",
    permalink: "https://www.youtube.com/shorts/LcAA3PCR0No",
    publishedAt: "2026-12-13T22:30:35.000Z",
    excerpt: "MANNA on the TABLE. Available on Amazon",
    contentType: "video",
  },
  {
    source: "authorInstagram", sourceId: "Dg1AG11SNtt",
    permalink: "https://www.instagram.com/reel/Dg1AG11SNtt/",
    publishedAt: "2026-12-12T00:21:01.000Z",
    excerpt: "", // No public caption verified. The UI uses a neutral platform label.
    contentType: "video",
  },
  {
    source: "personalInstagram", sourceId: "Dg0zpKoT7Kj",
    permalink: "https://www.instagram.com/reel/Dg0zpKoT7Kj/",
    publishedAt: "2026-12-11T22:35:11.000Z",
    excerpt: "Everyone is waiting for the rain to stop. I’m rather enjoying it.",
    contentType: "video",
  },
  {
    source: "youtube", sourceId: "idjZmKjbj-0",
    permalink: "https://www.youtube.com/shorts/idjZmKjbj-0",
    publishedAt: "2026-12-10T06:02:23.000Z",
    excerpt: "2026년 12월 10일",
    contentType: "video",
  },
  {
    source: "personalInstagram", sourceId: "Dgr2Sg2peCx",
    permalink: "https://www.instagram.com/reel/Dgr2Sg2peCx/",
    publishedAt: "2026-12-08T11:02:24.000Z",
    excerpt: "A little wonder from my picture book, BIG DREAMS IN EVERY COLOR.",
    contentType: "video",
  },
  {
    source: "authorInstagram", sourceId: "Dgv01ibknEe",
    permalink: "https://www.instagram.com/p/Dgv01ibknEe/",
    publishedAt: "2026-12-10T00:05:20.000Z",
    excerpt: "It’s been raining steadily since Sunday, as if the monsoon season were back.",
    contentType: "carousel",
  },
  {
    source: "youtube", sourceId: "59HU5ARDET0",
    permalink: "https://www.youtube.com/shorts/59HU5ARDET0",
    publishedAt: "2026-12-06T21:41:21.000Z",
    excerpt: "December 7, 2026",
    contentType: "video",
  },
];

/**
 * Verify both the account platform and the original source identifier.
 * Instagram carousels and photo posts use /p/; Reels typically use /reel/.
 * Never synthesize a Reel route for a photo or multi-image post.
 */
export function verifiedJournalPostUrl(post: JournalPost): boolean {
  try {
    const url = new URL(post.permalink);
    if (url.protocol !== "https:" || url.username || url.password) return false;
    const host = url.hostname.toLowerCase();
    if (post.source === "youtube") {
      if (post.contentType !== "video" || !/^[a-zA-Z0-9_-]{11}$/.test(post.sourceId)) return false;
      if (host !== "www.youtube.com" && host !== "youtube.com") return false;
      return url.pathname === "/watch"
        ? url.searchParams.get("v") === post.sourceId
        : url.pathname === "/shorts/" + post.sourceId || url.pathname === "/shorts/" + post.sourceId + "/";
    }
    if (host !== "www.instagram.com" && host !== "instagram.com") return false;
    if (!/^[a-zA-Z0-9_-]{5,40}$/.test(post.sourceId)) return false;
    const path = url.pathname.split("/").filter(Boolean);
    if (path.length !== 2 || path[1] !== post.sourceId) return false;
    if (!["p", "reel", "tv"].includes(path[0])) return false;
    return post.contentType === "video" || path[0] === "p";
  } catch {
    return false;
  }
}
