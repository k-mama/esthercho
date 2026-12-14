"use client";

import { usePathname } from "next/navigation";
import { localeFromPath, localeInterface, localizedHref } from "@/config/languages";
import { legalNav } from "@/content/legal-nav";
import { authorChannels } from "@/config/author-channels";

export function SiteFooter() {
  const pathname = usePathname();
  const locale = localeFromPath(pathname);
  const labels = localeInterface[locale];
  const copy = {
    officialSite: labels.copyright,
    credit: labels.credit,
    siteAria: labels.siteDescription,
    amazonAuthor: labels.authorPage,
  };

  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <section
          className="site-footer-site"
          aria-label={copy.siteAria}
        >
          <p className="site-footer-name">ESTHER CHO</p>
          <p className="site-footer-description">{copy.officialSite}</p>
          <a
            className="site-footer-author-link"
            href={authorChannels.amazonAuthor}
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.amazonAuthor} <span aria-hidden="true">↗</span>
          </a>
          <a
            className="site-footer-author-link site-footer-social-link"
            href={authorChannels.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Esther Cho Instagram @unniestable"
          >
            Instagram · @unniestable <span aria-hidden="true">↗</span>
          </a>
          <a
            className="site-footer-author-link site-footer-social-link"
            href={authorChannels.youtube}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Esther Cho YouTube channel @SungYeonChoBooks"
          >
            YouTube · @SungYeonChoBooks <span aria-hidden="true">↗</span>
          </a>
          <p className="site-footer-copyright">© 2026 Esther Cho</p>
        </section>

        <p className="site-footer-colophon">
          <span>{copy.credit}</span>
          <span aria-hidden="true"> · </span>
          <a href="mailto:emmaestro123@gmail.com">
            emmaestro123@gmail.com
          </a>
          <span aria-hidden="true"> · </span>
          <a href={localizedHref(locale, "/privacy")}>{legalNav[locale].privacy}</a>
          <span aria-hidden="true"> · </span>
          <a href={localizedHref(locale, "/terms")}>{legalNav[locale].terms}</a>
          <span aria-hidden="true"> · </span>
          <a href={localizedHref(locale, "/data-deletion")}>{legalNav[locale]["data-deletion"]}</a>
        </p>
      </div>
    </footer>
  );
}
