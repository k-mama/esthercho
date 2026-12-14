import type { Metadata } from "next";
import { htmlLanguage, localizedHref, supportedLocales, type SiteLocale } from "@/config/languages";
import { legalCopy, legalKinds, type LegalKind } from "@/content/legal";
import styles from "@/app/legal-pages.module.css";

type Props = { locale: SiteLocale; kind: LegalKind };

function renderParagraph(text: string) {
  return text.split(/(emmaestro123@gmail\.com)/g).map((part, index) =>
    part === "emmaestro123@gmail.com"
      ? <a key={index} href="mailto:emmaestro123@gmail.com">{part}</a>
      : part
  );
}

export function legalPageMetadata(locale: SiteLocale, kind: LegalKind): Metadata {
  const doc = legalCopy[locale][kind];
  const canonical = localizedHref(locale, `/${kind}`);
  return {
    title: doc.title,
    description: doc.description,
    alternates: {
      canonical,
      languages: Object.fromEntries(supportedLocales.map((language) => [
        htmlLanguage(language), localizedHref(language, `/${kind}`),
      ])),
    },
    openGraph: {
      type: "website",
      title: doc.title,
      description: doc.description,
      url: canonical,
      siteName: "Esther Cho",
      locale: htmlLanguage(locale).replace("-", "_"),
    },
    robots: { index: true, follow: true },
  };
}

export function LegalPage({ locale, kind }: Props) {
  const translation = legalCopy[locale];
  const doc = translation[kind];

  return (
    <main className={styles.page} lang={htmlLanguage(locale)}>
      <p className={styles.eyebrow}>{translation.eyebrow}</p>
      <h1>{doc.title}</h1>
      {doc.effective || doc.updated ? (
        <p className={styles.meta}>
          {[doc.effective, doc.updated].filter(Boolean).join(" · ")}
        </p>
      ) : null}
      {doc.intro.map((paragraph, index) => <p key={index}>{renderParagraph(paragraph)}</p>)}
      {doc.sections.map((section, index) => (
        <section key={index}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph, paragraphIndex) =>
            <p key={paragraphIndex}>{renderParagraph(paragraph)}</p>
          )}
        </section>
      ))}
      <hr />
      <nav aria-label={translation.eyebrow}>
        {legalKinds.filter((other) => other !== kind).map((other) => (
          <p key={other}>
            <a href={localizedHref(locale, `/${other}`)}>{translation.nav[other]} ↗</a>
          </p>
        ))}
      </nav>
    </main>
  );
}
