/**
 * Publisher-confirmed external identity links for Esther Cho / Sung Yeon Cho.
 * These URLs are canonical website source references, not claims that an API
 * connection, scheduled importer, or live Journal feed has been activated.
 *
 * Confirmed by publisher on 2026-12-14.
 */
export const authorChannels = {
  amazonAuthor: "https://www.amazon.com/stores/Sung-Yeon-Cho/author/B0HQCKGCXK",
  youtube: "https://www.youtube.com/@SungYeonChoBooks",
  instagram: "https://www.instagram.com/unniestable/",
  instagramHandle: "@unniestable",
  // Author/publisher has approved automatic public display of posts from this personal account in JOURNAL.
  personalInstagram: "https://www.instagram.com/esthercho0124/",
  personalInstagramHandle: "@esthercho0124",
  youtubeHandle: "@SungYeonChoBooks",
} as const;

/**
 * JOURNAL content-source policy, approved by the author via publisher.
 * Approval to display public posts is NOT a statement that API access,
 * a live feed, or production deployment already exists.
 */
export const journalSourcePolicy = {
  authorInstagram: { source: "instagram", handle: "@unniestable", autoPublishApproved: true },
  personalInstagram: { source: "instagram", handle: "@esthercho0124", autoPublishApproved: true },
  authorYouTube: { source: "youtube", handle: "@SungYeonChoBooks", autoPublishApproved: true },
} as const;
