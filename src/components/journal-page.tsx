import Image from "next/image";
import Link from "next/link";
import { JournalChannels } from "@/components/journal-channels";
import { localizedHref, type SiteLocale } from "@/config/languages";
import { journalCopy } from "@/content/journal";
import styles from "./journal-page.module.css";

const photograph = "/media/books/manna-making/breakfast-fruit-coffee.webp";
const mannaPhoto = "/media/books/manna-making/breakfast-berries.webp";
const dreamCover = "/media/books/big-dreams/cover.webp";

export function JournalPage({ locale }: { locale: SiteLocale }) {
  const c = journalCopy[locale];
  const bookHref = localizedHref(locale, "/books");
  const mannaHref = bookHref + "#manna-on-the-table";

  return (
    <main className={styles.journalPage}>
      <section className={styles.hero} aria-labelledby="journal-hero-heading">
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{c.heroLabel}</p>
            <div className={styles.shortRule} aria-hidden="true" />
            <h1 id="journal-hero-heading">
              <span>{c.heroFirst}</span>
              <em>{c.heroEmphasis}</em>
              <span>{c.heroLast}</span>
            </h1>
            <p className={styles.heroLead}>{c.heroDescription}</p>
            <div className={styles.heroLinks}>
              <a className={styles.textLink} href="#latest">{c.explore}<span aria-hidden="true"> ↗</span></a>
              <a className={styles.textLink} href="#behind">{c.discover}<span aria-hidden="true"> ↗</span></a>
            </div>
          </div>
          <div className={styles.heroImage}>
            <Image
              src={photograph}
              alt={locale === "ko" ? "조성연 작가가 직접 준비하고 촬영한 아침 식탁" : "A breakfast prepared and photographed by Esther Cho"}
              fill
              priority
              sizes="(max-width: 760px) 100vw, 48vw"
              className={styles.imageFill}
            />
            <div className={styles.imageCaption}>
              <span>{c.heroPhoto}</span>
              <strong>Between the Table and the Garden</strong>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.ribbon}>
        <div className="container"><p>{c.ribbon}</p><a href="#behind">{c.discover}<span aria-hidden="true"> ↗</span></a></div>
      </div>

      <JournalChannels locale={locale} />

      <section id="behind" className={styles.editorial} aria-labelledby="journal-behind-heading">
        <div className="container">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>{c.storyLabel}</p>
              <h2 id="journal-behind-heading">{c.storyTitle}</h2>
            </div>
            <p className={styles.sectionLead}>{c.storyIntro}</p>
          </div>
          <div className={styles.storiesGrid}>
            <article className={styles.story}>
              <figure className={styles.storyPhoto}>
                <Image
                  src={mannaPhoto}
                  alt={locale === "ko" ? "조성연 작가가 준비하고 찍은 아침 식사 사진" : "Breakfast prepared and photographed by Esther Cho"}
                  fill sizes="(max-width: 760px) 100vw, 49vw"
                  className={styles.imageFill}
                />
                <figcaption>{c.archiveCaption}</figcaption>
              </figure>
              <div className={styles.storyIndex}><span>{c.booksLabel}</span><span>01 / 02</span></div>
              <h3>{c.mannaHeading}</h3>
              <p>{c.mannaText}</p>
              <Link className={styles.textLink} href={mannaHref}>{c.readMore}<span aria-hidden="true"> ↗</span></Link>
            </article>

            <article className={styles.story}>
              <figure className={`${styles.storyPhoto} ${styles.dreamPhoto}`}>
                <Image
                  src={dreamCover}
                  alt={locale === "ko" ? "조성연 작가의 그림책 Big Dreams in Every Color의 표지" : "Published book cover of Big Dreams in Every Color by Sung Yeon Cho"}
                  fill sizes="(max-width: 760px) 100vw, 49vw"
                  className={styles.imageFill}
                />
                <figcaption>{c.coverCaption}</figcaption>
              </figure>
              <div className={styles.storyIndex}><span>{c.booksLabel}</span><span>02 / 02</span></div>
              <h3>{c.dreamHeading}</h3>
              <p>{c.dreamText}</p>
              <Link className={styles.textLink} href={bookHref}>{c.readMore}<span aria-hidden="true"> ↗</span></Link>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.bookBand} aria-labelledby="journal-books-heading">
        <div className={`container ${styles.bookBandInner}`}>
          <div className={styles.bookBandIntro}>
            <p className={styles.eyebrow}>{c.booksLabel}</p>
            <h2 id="journal-books-heading">{c.booksTitle}</h2>
            <p>{c.booksIntro}</p>
          </div>
          <div className={styles.bookRows}>
            <Link href={mannaHref} className={styles.bookRow} aria-label={`Manna on the Table — ${c.readMore}`}>
              <span className={styles.bookInitial} aria-hidden="true">M</span>
              <span className={styles.bookRowText}><strong>Manna on the Table</strong><span>{c.mannaEdition}</span></span>
              <span aria-hidden="true" className={styles.arrow}>↗</span>
            </Link>
            <Link href={bookHref} className={styles.bookRow} aria-label={`Big Dreams in Every Color — ${c.readMore}`}>
              <span className={styles.bookInitial} aria-hidden="true">B</span>
              <span className={styles.bookRowText}><strong>Big Dreams in Every Color</strong><span>{c.dreamEdition}</span></span>
              <span aria-hidden="true" className={styles.arrow}>↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.closing}>
        <div className="container">
          <p>{c.closing}</p>
          <Link className={styles.textLink} href={localizedHref(locale, "/about")}>{c.aboutAuthor}<span aria-hidden="true"> ↗</span></Link>
        </div>
      </section>
    </main>
  );
}
