"use client";

import { useState } from "react";
import { authorChannels } from "@/config/author-channels";
import type { SiteLocale } from "@/config/languages";
import { journalCopy } from "@/content/journal";
import styles from "./journal-page.module.css";

type ChannelKey = "all" | "authorInstagram" | "personalInstagram" | "youtube";

const accounts = [
  {
    id: "authorInstagram" as const,
    platform: "Instagram",
    handle: authorChannels.instagramHandle,
    href: authorChannels.instagram,
    monogram: "01",
  },
  {
    id: "personalInstagram" as const,
    platform: "Instagram",
    handle: authorChannels.personalInstagramHandle,
    href: authorChannels.personalInstagram,
    monogram: "02",
  },
  {
    id: "youtube" as const,
    platform: "YouTube",
    handle: authorChannels.youtubeHandle,
    href: authorChannels.youtube,
    monogram: "▶",
  },
];

export function JournalChannels({ locale }: { locale: SiteLocale }) {
  const c = journalCopy[locale];
  const [filter, setFilter] = useState<ChannelKey>("all");
  const filters: Array<{ id: ChannelKey; label: string }> = [
    { id: "all", label: c.all },
    { id: "authorInstagram", label: c.authorInstagram },
    { id: "personalInstagram", label: c.personalInstagram },
    { id: "youtube", label: c.youtube },
  ];
  const visible = accounts.filter((account) => filter === "all" || filter === account.id);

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
              onClick={() => setFilter(item.id)}
              aria-pressed={filter === item.id}
              className={styles.filter}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className={styles.feedGrid} aria-live="polite" aria-atomic="false">
          {visible.map((account) => (
            <article className={styles.account} key={account.id}>
              <div className={styles.accountArtwork}>
                <span className={styles.accountArtworkPlatform}>{account.platform} / {account.handle}</span>
                <span className={styles.accountArtworkSymbol} aria-hidden="true">{account.monogram}</span>
              </div>
              <div className={styles.accountBody}>
                <p className={styles.accountKind}>{account.id === "authorInstagram" ? c.authorInstagram : account.id === "personalInstagram" ? c.personalInstagram : c.youtube}</p>
                <h3>{account.handle}</h3>
                <p>{c.pending}</p>
                <a
                  className={styles.accountLink}
                  href={account.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={c.openProfile + " — " + account.platform + " " + account.handle}
                >
                  {c.openProfile} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className={styles.feedNotice}><span aria-hidden="true" className={styles.noticeDot} />{c.pendingNote}</p>
      </div>
    </section>
  );
}
