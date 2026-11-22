import Image from "next/image";
import Link from "next/link";
import styles from "./first-edition-record.module.css";

type Locale = "ko" | "en";
type Placement = "story" | "books";

const firstEditionTitle = "너는 꿈이 뭐니?";
const authorNotePhoto = "/media/books/big-dreams/first-edition-author-note-2017.jpg";
const imprintPhoto = "/media/books/big-dreams/first-edition-imprint-2017.jpg";

export function FirstEditionRecord({ locale, placement }: { locale: Locale; placement: Placement }) {
  const ko = locale === "ko";
  const storyHref = ko
    ? "/ko/stories/the-picture-book-i-made-for-my-son/#first-edition-2017"
    : "/stories/the-picture-book-i-made-for-my-son/#first-edition-2017";

  if (placement === "books") {
    return (
      <aside className={`container ${styles.bookPreview}`} aria-labelledby="first-edition-preview-title">
        <Link className={styles.previewPhotoLink} href={storyHref}
          aria-label={ko ? "2017년 첫 책의 실제 페이지와 작가의 글 보기" : "Read the 2017 original book pages"}>
          <Image src={authorNotePhoto} width={2048} height={1536}
            sizes="(max-width: 720px) 92vw, 35vw"
            alt={ko ? "2017년 『너는 꿈이 뭐니?』에 인쇄된 아들에게 보내는 글을 촬영한 실제 사진" : "The author's note to her son in the 2017 book, photographed from the original printed page"} />
        </Link>
        <div className={styles.previewCopy}>
          <p className={styles.kicker}>{ko ? "2017 · 첫 책의 기록" : "2017 · THE FIRST EDITION"}</p>
          <h3 id="first-edition-preview-title">
            {ko ? "아들에게 들려주던 밤을 책으로 남겼다." : "The Bedtime Stories She Wanted to Keep."}
          </h3>
          <p>{ko
            ? "『너는 꿈이 뭐니?』의 첫 판에 실린 글에는 아이와 이불 속에서 나누던 이야기, 그리고 매일 밤의 인사가 남아 있다."
            : "In the first edition of 『너는 꿈이 뭐니?』, Esther wrote about stories shared beneath the covers and the goodnight words she and her husband had said to their son since birth."}
          </p>
          <Link className={styles.textLink} href={storyHref}>
            {ko ? "2017년 초판의 실제 페이지 보기" : "See the original 2017 pages"}
            <span aria-hidden="true"> →</span>
          </Link>
        </div>
      </aside>
    );
  }

  return (
    <section id="first-edition-2017" className={styles.archive} aria-labelledby="first-edition-record-title">
      <header className={styles.heading}>
        <p className={styles.kicker}>{ko ? "2017 · 처음 세상에 나온 책" : "2017 · THE FIRST BOOK"}</p>
        <h2 id="first-edition-record-title">
          {ko ? "아들, 잘 자. 굿나잇, 아이 러브 유!!!" : "Goodnight. I Love You."}
        </h2>
        <p className={styles.lead}>{ko
          ? `2017년 6월 28일 발행된 『${firstEditionTitle}』의 실제 책 속 페이지다. 조성연은 아이와 함께한 밤들을 잊지 않으려고 이 책을 만들었다고 썼다.`
          : `These are real pages from 『${firstEditionTitle}』, first published on June 28, 2017. Esther wrote that she made the book to hold on to the nights she spent telling her son stories.`}
        </p>
      </header>
      <blockquote className={styles.quote} lang={locale}>
        {ko
          ? "“아이와 함께했던 시간 중 가장 아름다웠던 때를 떠올려 보니 잠자리에서 동화를 들려주던 그때였다.”"
          : "“When I thought back to the loveliest moments with my child, I remembered the nights I told him stories at bedtime.”"}
      </blockquote>
      {!ko ? <p className={styles.translationNote}>English translation of the Korean words printed in the 2017 edition.</p> : null}
      <div className={styles.gallery}>
        <figure className={styles.pagePhoto}>
          <a href={authorNotePhoto} target="_blank" rel="noopener noreferrer"
            aria-label={ko ? "아들에게 쓴 글 사진 크게 보기" : "Open the full 2017 author's note photograph"}>
            <Image src={authorNotePhoto} width={2048} height={1536} sizes="(max-width: 720px) 92vw, 42vw"
              alt={ko ? "2017년 초판 분홍색 지면의 작가의 글. 잠자리 동화와 아들에게 보내는 굿나잇 인사를 기록했다" : "Unaltered photograph of the 2017 first-edition author's note describing bedtime stories and a family goodnight greeting"}/>
          </a>
          <figcaption>{ko ? "2017년 초판 · 아들에게 보내는 작가의 글" : "2017 first edition · the author's note to her son"}</figcaption>
        </figure>
        <figure className={styles.pagePhoto}>
          <a href={imprintPhoto} target="_blank" rel="noopener noreferrer"
            aria-label={ko ? "2017년 초판 판권 페이지 사진 크게 보기" : "Open the full 2017 imprint page photograph"}>
            <Image src={imprintPhoto} width={2048} height={1536} sizes="(max-width: 720px) 92vw, 42vw"
              alt={ko ? "2017년 『너는 꿈이 뭐니?』 초판 판권. 글·그림 조성연, 2017년 6월 28일 발행" : "Unaltered photograph of the 2017 colophon naming Cho Sungyeon as writer and illustrator, published June 28, 2017"}/>
          </a>
          <figcaption>{ko ? "2017년 초판 · 글·그림 및 발행 기록" : "2017 first edition · authorship and publication record"}</figcaption>
          <p className={styles.authorBio}>
            {ko
              ? "“남들이 볼 땐 형 같은 엄마라지만, 엄마라고 불릴 때 젤 행복한 아들바보 평범한 아줌마.”"
              : "“They say I look more like my son's big brother than his mom. But nothing makes me happier than being called Mom. Just an ordinary woman crazy about her son.”"}
          </p>
          {!ko ? <p className={styles.bioTranslationNote}>English rendering of the 2017 printed author bio.</p> : null}
        </figure>
      </div>
      <p className={styles.sourceNote}>{ko
        ? "실제 2017년 초판 책을 촬영한 사진이다. 현재의 개정판과 제목·발행 정보를 구분한다. 각 사진을 누르면 원본 크기로 볼 수 있다."
        : "These are photographs of the original 2017 printed edition, not pages of the current revised book. Open either photograph to view the complete page."}
      </p>
    </section>
  );
}
