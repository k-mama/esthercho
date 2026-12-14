/**
 * Stable, text-first contract for authorized public social posts.
 *
 * Content is intentionally empty until the Instagram and YouTube importers
 * are connected and source-verified. NEVER invent posts, publish timestamps,
 * captions, or author quotes to fill the JOURNAL.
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
  excerpt: string; // exact excerpt from the public original, not AI-generated copy
  contentType: "image" | "carousel" | "video";
  // Only optimized local /media/journal/ paths, never uncontrolled remote images.
  localPreview?: string;
  previewAlt?: string;
};

export const journalPosts: readonly JournalPost[] = [];

export function verifiedJournalPostUrl(post: JournalPost): boolean {
  try {
    const url = new URL(post.permalink);
    if (url.protocol !== "https:" || url.username || url.password) return false;
    const host = url.hostname.toLowerCase();
    if (post.source === "youtube") {
      return (host === "www.youtube.com" || host === "youtube.com") &&
        (url.pathname === "/watch" || url.pathname.startsWith("/shorts/"));
    }
    return (host === "www.instagram.com" || host === "instagram.com") &&
      (/^\/(p|reel|tv)\/[^/]+/.test(url.pathname));
  } catch {
    return false;
  }
}
