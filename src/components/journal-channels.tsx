"use client";

import { useEffect, useMemo, useState } from "react";
import { authorChannels } from "@/config/author-channels";
import { htmlLanguage, type SiteLocale } from "@/config/languages";
import { journalCopy } from "@/content/journal";
import {
  journalPosts,
  verifiedJournalPostUrl,
  type JournalPost,
  type JournalSource,
} from "@/content/journal-posts";
import styles from "./journal-page.module.css";

const POSTS_PER_CHANNEL = 3;

const accounts: ReadonlyArray<{
  id: JournalSource;
  platform: "Instagram" | "YouTube";
  handle: string;
  href: string;
}> = [
  { id: "authorInstagram", platform: "Instagram", handle: authorChannels.instagramHandle, href: authorChannels.instagram },
  { id: "personalInstagram", platform: "Instagram", handle: authorChannels.personalInstagramHandle, href: authorChannels.personalInstagram },
  { id: "youtube", platform: "YouTube", handle: authorChannels.youtubeHandle, href: authorChannels.youtube },
];

function verifiedYouTubePosts(raw: unknown): JournalPost[] {
  if (!raw || typeof raw !== "object" || !("posts" in raw) || !Array.isArray(raw.posts)) return [];
  return raw.posts
    .filter((post): post is JournalPost => {
      if (!post || typeof post !== "object") return false;
      if (post.source !== "youtube" || post.contentType !== "video") return false;
      if (typeof post.sourceId !== "string" || !/^[a-zA-Z0-9_-]{11}$/.test(post.sourceId)) return false;
      if (typeof post.excerpt !== "string" || post.excerpt.length > 300) return false;
      if (typeof post.publishedAt !== "string" || Number.isNaN(Date.parse(post.publishedAt))) return false;
      if (typeof post.permalink !== "string" || !verifiedJournalPostUrl(post)) return false;
      try {
        return new URL(post.permalink).searchParams.get("v") === post.sourceId;
      } catch {
        return false;
      }
    })
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
    .slice(0, POSTS_PER_CHANNEL);
}

function formatDate(isoDate: string, locale: SiteLocale) {
  return new Intl.DateTimeFormat(htmlLanguage(locale), {
    year: "numeric", month: "short", day: "numeric", timeZone: "UTC",
  }).format(new Date(isoDate));
}

export function JournalChannels({ locale }: { locale: SiteLocale }) {
  const c = journalCopy[locale];
  const [youtubeLive, setYoutubeLive] = useState<JournalPost[]>([]);
  const [activeEmbed, setActiveEmbed] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let mounted = true;
    fetch("/api/journal-youtube", { signal: controller.signal, credentials: "omit" })
      .then((response) => response.ok ? response.json() : null)
      .then((data: unknown) => {
        if (mounted) setYoutubeLive(verifiedYouTubePosts(data));
      })
      .catch(() => {
        // Retain verified static YouTube posts when the live channel feed fails.
      });
    return () => { mounted = false; controller.abort(); };
  }, []);

  // Each account has its own latest-three window. One busy channel can never
  // displace another channel's posts from the JOURNAL.
  const postsByChannel = useMemo(() => {
    const published = [
      ...journalPosts.filter((post) => post.source !== "youtube"),
      ...(youtubeLive.length ? youtubeLive : journalPosts.filter((post) => post.source === "youtube")),
    ].filter(verifiedJournalPostUrl).sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));

    const result: Record<JournalSource, JournalPost[]> = {
      authorInstagram: [],
      personalInstagram: [],
      youtube: [],
    };
    const seen = new Set<string>();

    for (const post of published) {
      const key = post.source + ":" + post.sourceId;
      if (seen.has(key) || result[post.source].length >= POSTS_PER_CHANNEL) continue;
      seen.add(key);
      result[post.source].push(post);
    }
    return result;
  }, [youtubeLive]);

  const labelFor = (source: JournalSource) =>
    source === "authorInstagram" ? c.authorInstagram :
    source === "personalInstagram" ? c.personalInstagram : c.youtube;

  return (
    <section id="latest" className={styles.channels} aria-labelledby="journal-channels-heading">
      <div className="container">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>{c.channelsLabel}</p>
            <h2 id="journal-channels-heading">{c.channelsTitle}</h2>
          </div>
          <p className={styles.sectionLead}>{c.channelsIntro}</p>
        </div>

        {accounts.map((account) => {
          const posts = postsByChannel[account.id];
          return (
            <section className={styles.channelGroup} key={account.id} aria-labelledby={"journal-source-" + account.id}>
              <div className={styles.channelGroupHeader}>
                <div>
                  <p className={styles.channelPlatform}>{account.platform}</p>
                  <h3 id={"journal-source-" + account.id}>{labelFor(account.id)}</h3>
                </div>
                <a className={styles.channelGroupLink} href={account.href} target="_blank" rel="noopener noreferrer">
                  {account.handle} <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className={styles.feedGrid} aria-live={account.id === "youtube" ? "polite" : "off"}>
                {posts.length ? posts.map((post) => {
                  const isYouTube = post.source === "youtube";
                  const embed = activeEmbed === post.source + post.sourceId;
                  const mediaType = post.contentType;
                  const mediaLabel = isYouTube
                    ? "YOUTUBE"
                    : mediaType === "carousel" ? "INSTAGRAM CAROUSEL"
                    : mediaType === "image" ? "INSTAGRAM PHOTO" : "INSTAGRAM REEL";
                  const description = post.excerpt.trim() || mediaLabel;
                  // Original permalink determines /p/ versus /reel/. /p/ supports
                  // photographs and multi-image carousels through Instagram's embed.
                  const instagramRoute = isYouTube ? "" : new URL(post.permalink).pathname.split("/")[1];
                  const embedUrl = isYouTube
                    ? "https://www.youtube-nocookie.com/embed/" + post.sourceId
                    : "https://www.instagram.com/" + instagramRoute + "/" + encodeURIComponent(post.sourceId) + "/embed/";
                  return (
                    <article className={styles.postCard} key={post.source + post.sourceId}>
                      <div className={embed && !isYouTube ? `${styles.postVisual} ${styles.postVisualExpanded}` : styles.postVisual}>
                        {embed ? (
                          <iframe
                            className={styles.postFrame}
                            src={embedUrl}
                            title={description + " — " + account.handle}
                            loading="lazy"
                            allow="encrypted-media; picture-in-picture; web-share; fullscreen"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                          />
                        ) : (
                          <button
                            type="button"
                            className={styles.postPlayer}
                            onClick={() => setActiveEmbed(post.source + post.sourceId)}
                            aria-label={description + " — " + account.handle}
                            style={isYouTube ? {
                              backgroundImage: "linear-gradient(rgba(13,34,49,.15),rgba(13,34,49,.55)),url(https://i.ytimg.com/vi/" + post.sourceId + "/hqdefault.jpg)",
                            } : undefined}
                          >
                            <span className={styles.postPlayGlyph} aria-hidden="true">{mediaType === "video" ? "▶" : mediaType === "carousel" ? "▤" : "▧"}</span>
                            <span className={styles.postPlayText}>{mediaLabel}</span>
                          </button>
                        )}
                      </div>
                      <div className={styles.postBody}>
                        <time className={styles.postDate} dateTime={post.publishedAt}>{formatDate(post.publishedAt, locale)}</time>
                        <h4>{description}</h4>
                        <a className={styles.accountLink} href={post.permalink} target="_blank" rel="noopener noreferrer">
                          {c.openProfile} <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </article>
                  );
                }) : (
                  <p className={styles.emptyChannel}>{c.pending}</p>
                )}
              </div>
            </section>
          );
        })}

        <p className={styles.feedNotice}><span aria-hidden="true" className={styles.noticeDot}/>{c.pendingNote}</p>
      </div>
    </section>
  );
}
