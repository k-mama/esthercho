"use client";

import { useEffect, useMemo, useState } from "react";
import { authorChannels } from "@/config/author-channels";
import { htmlLanguage, type SiteLocale } from "@/config/languages";
import { journalCopy } from "@/content/journal";
import { journalPosts, verifiedJournalPostUrl, type JournalPost, type JournalSource } from "@/content/journal-posts";
import styles from "./journal-page.module.css";

type ChannelKey = "all" | JournalSource;

const accounts = [
  {
    id: "authorInstagram" as const,
    platform: "Instagram",
    handle: authorChannels.instagramHandle,
    href: authorChannels.instagram,
  },
  {
    id: "personalInstagram" as const,
    platform: "Instagram",
    handle: authorChannels.personalInstagramHandle,
    href: authorChannels.personalInstagram,
  },
  {
    id: "youtube" as const,
    platform: "YouTube",
    handle: authorChannels.youtubeHandle,
    href: authorChannels.youtube,
  },
];

const MAX_VISIBLE = 9;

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
        const url = new URL(post.permalink);
        return url.searchParams.get("v") === post.sourceId;
      } catch { return false; }
    })
    .slice(0, 8);
}

function formatDate(isoDate: string, locale: SiteLocale) {
  return new Intl.DateTimeFormat(htmlLanguage(locale), { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" }).format(new Date(isoDate));
}

export function JournalChannels({ locale }: { locale: SiteLocale }) {
  const c = journalCopy[locale];
  const [filter, setFilter] = useState<ChannelKey>("all");
  const [youtubeLive, setYoutubeLive] = useState<JournalPost[]>([]);
  const [activeEmbed, setActiveEmbed] = useState<string | null>(null);
  const filters: Array<{ id: ChannelKey; label: string }> = [
    { id: "all", label: c.all },
    { id: "authorInstagram", label: c.authorInstagram },
    { id: "personalInstagram", label: c.personalInstagram },
    { id: "youtube", label: c.youtube },
  ];

  useEffect(() => {
    const controller = new AbortController();
    let mounted = true;
    fetch("/api/journal-youtube", { signal: controller.signal, credentials: "omit" })
      .then((response) => response.ok ? response.json() : null)
      .then((data: unknown) => {
        if (mounted) setYoutubeLive(verifiedYouTubePosts(data));
      })
      .catch(() => {
        // Keep the source-verified static snapshot when the RSS endpoint fails.
      });
    return () => { mounted = false; controller.abort(); };
  }, []);

  const posts = useMemo(() => {
    const published = [
      ...journalPosts.filter((p) => p.source !== "youtube"),
      ...(youtubeLive.length ? youtubeLive : journalPosts.filter((p) => p.source === "youtube")),
    ].filter(verifiedJournalPostUrl);
    const ids = new Set<string>();
    return published
      .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
      .filter((p) => {
        const id = p.source + ":" + p.sourceId;
        if (ids.has(id)) return false;
        ids.add(id);
        return true;
      })
      .slice(0, MAX_VISIBLE);
  }, [youtubeLive]);

  const visible = filter === "all" ? posts : posts.filter((post) => post.source === filter);
  const labelFor = (source: JournalSource) =>
    source === "authorInstagram" ? c.authorInstagram : source === "personalInstagram" ? c.personalInstagram : c.youtube;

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

        <div className={styles.filters} role="group" aria-label={c.channelsTitle}>
          {filters.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => { setFilter(item.id); setActiveEmbed(null); }}
              aria-pressed={filter === item.id}
              className={styles.filter}
            >{item.label}</button>
          ))}
        </div>

        <div className={styles.feedGrid} aria-live="polite" aria-atomic="false">
          {visible.map((post) => {
            const isYouTube = post.source === "youtube";
            const embed = activeEmbed === post.source + post.sourceId;
            const url = isYouTube
              ? "https://www.youtube-nocookie.com/embed/" + post.sourceId
              : "https://www.instagram.com/reel/" + encodeURIComponent(post.sourceId) + "/embed/";
            const handle = accounts.find((a) => a.id === post.source)?.handle ?? "";
            return (
              <article className={styles.postCard} key={post.source + post.sourceId}>
                <div className={styles.postVisual}>
                  {embed ? (
                    <iframe
                      className={styles.postFrame}
                      src={url}
                      title={post.excerpt + " — " + handle}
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
                      aria-label={c.openProfile + " — " + post.excerpt}
                      style={isYouTube ? { backgroundImage: "linear-gradient(rgba(13,34,49,.15),rgba(13,34,49,.55)),url(https://i.ytimg.com/vi/" + post.sourceId + "/hqdefault.jpg)" } : undefined}
                    >
                      <span className={styles.postPlayGlyph} aria-hidden="true">▶</span>
                      <span className={styles.postPlayText}>{isYouTube ? "YOUTUBE" : "INSTAGRAM REEL"}</span>
                    </button>
                  )}
                </div>
                <div className={styles.postBody}>
                  <p className={styles.accountKind}>{labelFor(post.source)} · {handle}</p>
                  <time className={styles.postDate} dateTime={post.publishedAt}>{formatDate(post.publishedAt, locale)}</time>
                  <h3>{post.excerpt}</h3>
                  <a className={styles.accountLink} href={post.permalink} target="_blank" rel="noopener noreferrer">
                    {c.openProfile} <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
        <p className={styles.feedNotice}><span aria-hidden="true" className={styles.noticeDot}/>{c.pendingNote}</p>

        <nav className={styles.channelLinks} aria-label={c.channelsLabel}>
          {accounts.map((account) => (
            <a key={account.id} href={account.href} target="_blank" rel="noopener noreferrer">
              <span>{account.platform}</span>
              <strong>{account.handle}</strong>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
