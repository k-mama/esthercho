import Image from "next/image";
import Link from "next/link";
import styles from "./first-edition-record.module.css";

type Locale = "ko" | "en";
type Placement = "story" | "books";

type ArchivalPhoto = {
  src: string;
  caption: { ko: string; en: string };
  alt: { ko: string; en: string };
};

// The two displayed cover images are publisher-selected presentation edits, not untouched archival photos.
// Original physical-book cover photographs remain preserved in this folder as .jpg files.
// The interior spread remains an unaltered photograph.
const originalPhotos: ArchivalPhoto[] = [
  {
    src: "/media/books/big-dreams/original-2017-front-cover-clean.webp",
    caption: { ko: "2017년 초판 · 앞표지", en: "2017 first edition · front cover" },
    alt: {
      ko: "2017년 초판 『너는 꿈이 뭐니?』 앞표지의 검은 주변 배경을 제거한 표시용 이미지. 손글씨 제목과 작은 아이들 그림이 보인다.",
      en: "Cleaned presentation image of the 2017 Korean book 너는 꿈이 뭐니? front cover, with its handwritten title and small children illustrations.",
    },
  },
  {
    src: "/media/books/big-dreams/original-2017-back-cover-clean.webp",
    caption: { ko: "2017년 초판 · 뒷표지", en: "2017 first edition · back cover" },
    alt: {
      ko: "2017년 초판 동화책 뒷표지의 검은 주변 배경을 제거한 표시용 이미지. 빨간 망토를 한 검은 강아지의 손그림이 있다.",
      en: "Cleaned presentation image of the 2017 book back cover, with a hand-drawn black dog wearing a red cape.",
    },
  },
  {
    src: "/media/books/big-dreams/original-2017-interior-spread.jpg",
    caption: { ko: "2017년 초판 · 실제 펼친 내지", en: "2017 first edition · an actual interior spread" },
    alt: {
      ko: "펼쳐 놓은 2017년 동화책의 실제 내지. 왼쪽에는 한국어와 Big Doggy가 들어간 손글씨, 오른쪽에는 빨간 망토의 검은 강아지 그림이 있다.",
      en: "Photograph of an actual interior spread of the 2017 book: handwritten Korean and Big Doggy on the left, and a caped black dog on the right.",
    },
  },
];

function OriginalPhoto({ photo, locale, loading = "lazy" }: {
  photo: ArchivalPhoto;
  locale: Locale;
  loading?: "lazy" | "eager";
}) {
  return (
    <figure className={styles.photo}>
      <a href={photo.src} target="_blank" rel="noopener noreferrer"
        aria-label={locale === "ko" ? `${photo.caption.ko} 크게 보기` : `Open ${photo.caption.en} at full resolution`}>
        <Image src={photo.src} alt={photo.alt[locale]} width={2048} height={1536}
          loading={loading} sizes="(max-width: 720px) 92vw, (max-width: 1100px) 44vw, 34vw" />
      </a>
      <figcaption>{photo.caption[locale]}</figcaption>
    </figure>
  );
}

/** Two distinct experiences: a concise provenance preview in Books and a personal story in Story 16. */
export function FirstEditionRecord({ locale, placement }: { locale: Locale; placement: Placement }) {
  const ko = locale === "ko";
  const storyHref = ko
    ? "/ko/stories/the-picture-book-i-made-for-my-son/#first-edition-2017"
    : "/stories/the-picture-book-i-made-for-my-son/#first-edition-2017";

  if (placement === "books") {
    return (
      <section id="original-picture-book-2017" className={`container ${styles.bookFeature}`}
        aria-labelledby="original-book-2017-title">
        <div className={styles.bookIntro}>
          <div>
            <p className={styles.eyebrow}>{ko ? "원점 · 2017년 첫 책" : "THE BEGINNING · 2017"}</p>
            <h3 id="original-book-2017-title">
              {ko ? "아들을 위해 만든 책이, 2017년에 이미 있었다." : "The First Book Was Made for Her Son in 2017."}
            </h3>
          </div>
          <div className={styles.bookCopy}>
            <p>{ko
              ? "지금의 『내 꿈은 말이지?』보다 먼저, 『너는 꿈이 뭐니?』가 있었다. 글도 그림도 조성연이 직접 맡아 2017년 6월 28일 세상에 내놓은 책이다."
              : "Long before the revised picture book, Esther wrote and illustrated 『너는 꿈이 뭐니?』. It was first published on June 28, 2017."}
            </p>
            <p>{ko
              ? "초판의 작가 소개에는 ‘엄마라고 불릴 때 젤 행복한’ 사람이라는 말이 적혀 있다. 아들과 나누었던 잠자리 이야기를 오래 간직하고 싶어 했던 엄마의 마음도 책 안에 남아 있다."
              : "In that first edition, she described herself as happiest when her son called her Mom. She wrote about wanting to preserve the nights they had spent telling stories under the covers."}
            </p>
            <Link className={styles.textLink} href={storyHref}>
              {ko ? "2017년의 책과 아들의 이야기 읽기" : "Read the story behind the 2017 book"}
              <span aria-hidden="true"> →</span>
            </Link>
          </div>
        </div>
        <div className={styles.bookPhotoGrid} aria-label={ko ? "2017년 첫판의 정리된 앞·뒷표지 이미지와 실제 내지 사진" : "2017 picture book: two cleaned cover images and one original interior photograph"}>
          {originalPhotos.map((photo) => <OriginalPhoto key={photo.src} photo={photo} locale={locale} />)}
        </div>
        <p className={styles.provenance}>{ko
          ? "2017년 실물 책을 바탕으로 한 표지 정리 이미지 2장과 촬영한 내지 사진 1장 · 『너는 꿈이 뭐니?』(글·그림 조성연). 원본 표지 사진은 별도로 보존되어 있습니다. 지금의 개정판과는 제목과 판본이 다릅니다."
          : "The two covers are cleaned presentation images based on photographs of the actual 2017 first edition of 『너는 꿈이 뭐니?』; the interior is an original photograph. The untouched cover photos remain archived. This is a different edition from the one available today."}
        </p>
      </section>
    );
  }

  return (
    <section id="first-edition-2017" className={styles.storyArchive} aria-labelledby="story-first-edition-title">
      <header className={styles.storyIntro}>
        <p className={styles.eyebrow}>{ko ? "2017년 · 엄마가 남긴 첫 책" : "2017 · A MOTHER'S FIRST BOOK"}</p>
        <h2 id="story-first-edition-title">
          {ko ? "아들이 자라자, 함께 동화를 나누던 밤을 책으로 남겼다." : "She Wanted to Keep the Bedtime Stories They Shared."}
        </h2>
        <p>{ko
          ? "아들이 어른이 되어 가던 때, 조성연은 어린 아들과 이불 속에서 나누던 이야기를 떠올렸다. 2017년 출간된 첫 책 『너는 꿈이 뭐니?』에는 그 시간을 오래 기억하고 싶다는 마음이 적혀 있다."
          : "As her son grew up, Esther looked back on the stories they had shared under the covers. In her first book, 『너는 꿈이 뭐니?』, published in 2017, she wrote that she wanted to remember those nights for a long time."}
        </p>
      </header>
      <blockquote className={styles.printedQuote}>
        {ko ? (
          <>어느 날 선물처럼 찾아와 줬던 아이가<br />손님처럼 떠나려는 어른이 되어<br />내 품에서 벗어나려 한다.</>
        ) : (
          <>The child who came to me like a gift<br />has grown into an adult, almost a guest<br />about to leave my arms.</>
        )}
      </blockquote>
      <p className={styles.quoteSource}>{ko
        ? "— 2017년 초판에 인쇄된 ‘작가의 글’ 중에서"
        : "— English translation of a passage from the author's note printed in the 2017 first edition"}
      </p>
      <p className={styles.reflectiveCopy}>{ko
        ? "그때 가장 아름다웠다고 떠올린 순간은 아이에게 잠자리 동화를 들려주던 시간이었다. 엄마는 글을 쓰고 그림을 그려 그 밤의 이야기를 책으로 만들었다."
        : "The moments she remembered most tenderly were the nights she told him stories before sleep. She wrote and drew so she could keep a part of those nights in a book."}
      </p>
      <div className={styles.storyPhotoGrid} aria-label={ko ? "2017년 첫판의 정리된 표지 이미지 두 장과 실물 내지 사진" : "Two cleaned cover images and one original interior photograph"}>
        {originalPhotos.map((photo) => <OriginalPhoto key={photo.src} photo={photo} locale={locale} />)}
      </div>
      <div className={styles.memoryClose}>
        <p className={styles.memoryLabel}>{ko ? "2017년 책에 남긴 인사" : "THE GOODNIGHT WORDS PRINTED IN 2017"}</p>
        <blockquote>{ko ? (
          <>아들,<br />잘 자.<br />굿나잇,<br />아이 러브 유!!!</>
        ) : (
          <>My son,<br />Sleep well.<br />Goodnight.<br />I love you!!!</>
        )}</blockquote>
        <p>{ko
          ? "아이가 태어난 날부터 부모가 아이에게 해주던 인사라고, 초판의 작가 글 끝에 적혀 있다. 당시 작가 소개에는 이렇게 쓰여 있다. ‘남들이 볼 땐 형 같은 엄마라지만, 엄마라고 불릴 때 젤 행복한 아들바보 평범한 아줌마.’"
          : "Her 2017 note explains that she and her husband had said these goodnight words to their son since the day he was born. Her author bio also says she was happiest simply being called Mom."}
        </p>
      </div>
      <p className={styles.provenance}>{ko
        ? "2017년 초판 실물 사진을 바탕으로 앞·뒷표지의 주변 배경만 정리해 표시했습니다. 원본 표지 사진은 별도로 보존되어 있고, 펼친 내지는 실제 촬영 사진입니다. 당시 판권지에 따르면 6월 22일 인쇄, 6월 28일 발행됐습니다. 지금의 개정판 『내 꿈은 말이지?』·영어판 『Big Dreams in Every Color』와 구분합니다. 이미지를 누르면 크게 볼 수 있습니다."
        : "The front and back covers shown here are cleaned presentation images based on photographs of the real 2017 edition; the original cover photos are preserved separately. The interior spread is an untouched photograph. The imprint records printing on June 22 and publication on June 28, 2017. This is not the current revised edition, 『내 꿈은 말이지?』 / Big Dreams in Every Color. Select an image to enlarge it."}
      </p>
    </section>
  );
}
