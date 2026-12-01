import type { SiteLocale } from "@/config/languages";
import styles from "./manna-editions.module.css";

const editions = [
  {
    language: "English",
    code: "en",
    subtitle: "Getting to Know God, One Morning at a Time",
    paperback: "https://www.amazon.com/dp/B0HTBZVWKR",
    kindle: "https://www.amazon.com/dp/B0HMJ5BV2Y",
  },
  {
    language: "Español",
    code: "es",
    subtitle: "Conociendo a Dios, una mañana a la vez",
    paperback: "https://www.amazon.com/dp/B0HTCFZYQN",
    kindle: "https://www.amazon.com/dp/B0H9SV21TN",
  },
] as const;

const labels: Record<SiteLocale, { eyebrow: string; title: string; intro: string; paperback: string; kindle: string; note: string }> = {
  en: {
    eyebrow: "ENGLISH & SPANISH EDITIONS", title: "Choose how you’d like to read.",
    intro: "Both editions are available as paperback and Kindle eBook. Each link opens its corresponding Amazon US listing.",
    paperback: "Paperback", kindle: "Kindle eBook",
    note: "Final prices and availability are shown on Amazon and may vary by marketplace.",
  },
  ko: {
    eyebrow: "영어판 · 스페인어판 출간", title: "읽고 싶은 언어와 판본을 골라주세요.",
    intro: "두 언어판 모두 종이책과 Kindle 전자책으로 출간되었습니다. 각 링크는 미국 아마존의 해당 판본으로 연결됩니다.",
    paperback: "종이책", kindle: "Kindle 전자책",
    note: "가격과 구매 가능 여부는 국가와 시점에 따라 다를 수 있으므로 아마존에서 확인해 주세요.",
  },
  de: { eyebrow: "AUSGABEN AUF ENGLISCH UND SPANISCH", title: "Sprache und Ausgabe wählen.", intro: "Beide Ausgaben sind als Taschenbuch und Kindle-E-Book bei Amazon USA erhältlich.", paperback: "Taschenbuch", kindle: "Kindle-E-Book", note: "Preise und Verfügbarkeit können je nach Land variieren." },
  es: { eyebrow: "EDICIONES EN INGLÉS Y ESPAÑOL", title: "Elige cómo quieres leerlo.", intro: "Ambas ediciones están disponibles en tapa blanda y Kindle. Los enlaces llevan a Amazon Estados Unidos.", paperback: "Tapa blanda", kindle: "eBook Kindle", note: "Los precios y la disponibilidad pueden variar según el país." },
  fr: { eyebrow: "ÉDITIONS ANGLAISE ET ESPAGNOLE", title: "Choisissez votre édition.", intro: "Les deux éditions sont disponibles en livre broché et en ebook Kindle sur Amazon États-Unis.", paperback: "Livre broché", kindle: "Ebook Kindle", note: "Les prix et la disponibilité peuvent varier selon le pays." },
  it: { eyebrow: "EDIZIONI IN INGLESE E SPAGNOLO", title: "Scegli come leggerlo.", intro: "Entrambe le edizioni sono disponibili in brossura e in formato Kindle su Amazon USA.", paperback: "Brossura", kindle: "eBook Kindle", note: "Prezzi e disponibilità possono variare a seconda del Paese." },
  ja: { eyebrow: "英語版・スペイン語版 発売中", title: "言語と形式をお選びください。", intro: "どちらもペーパーバックとKindle電子書籍で出版されています。リンク先は米国Amazonです。", paperback: "ペーパーバック", kindle: "Kindle電子書籍", note: "価格や販売状況は国・地域によって異なる場合があります。" },
  "pt-br": { eyebrow: "EDIÇÕES EM INGLÊS E ESPANHOL", title: "Escolha sua edição.", intro: "As duas edições estão disponíveis em capa comum e eBook Kindle na Amazon dos EUA.", paperback: "Capa comum", kindle: "eBook Kindle", note: "Preços e disponibilidade podem variar conforme o país." },
  "zh-cn": { eyebrow: "英语版与西班牙语版", title: "选择想阅读的版本。", intro: "两个语言版本均已推出平装书与 Kindle 电子书。链接指向美国亚马逊。", paperback: "平装书", kindle: "Kindle 电子书", note: "价格和供货情况可能因地区而异。" },
  "zh-tw": { eyebrow: "英語版與西班牙語版", title: "選擇想閱讀的版本。", intro: "兩種語言版本皆已推出平裝書與 Kindle 電子書。連結通往美國 Amazon。", paperback: "平裝書", kindle: "Kindle 電子書", note: "價格及供貨情況可能因地區而異。" },
};

export function MannaEditions({ locale }: { locale: SiteLocale }) {
  const t = labels[locale];
  return (
    <div className={styles.editions} id="manna-editions" aria-label={t.eyebrow}>
      <div className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>{t.eyebrow}</p>
          <h3>{t.title}</h3>
        </div>
        <p className={styles.intro}>{t.intro}</p>
      </div>
      <div className={styles.editionGrid}>
        {editions.map((edition, index) => (
          <div className={styles.edition} key={edition.code}>
            <div className={styles.editionHeading}>
              <span className={styles.index} aria-hidden="true">0{index + 1}</span>
              <div>
                <p className={styles.language}>{edition.language}</p>
                <h4>Manna on the Table</h4>
                <p className={styles.subtitle} lang={edition.code}>{edition.subtitle}</p>
              </div>
            </div>
            <div className={styles.links}>
              <a href={edition.paperback} target="_blank" rel="noopener noreferrer"
                aria-label={edition.language + " — " + t.paperback + " — Amazon US"}>
                <span>{t.paperback}</span><span aria-hidden="true">↗</span>
              </a>
              <a href={edition.kindle} target="_blank" rel="noopener noreferrer"
                aria-label={edition.language + " — " + t.kindle + " — Amazon US"}>
                <span>{t.kindle}</span><span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        ))}
      </div>
      <p className={styles.note}>{t.note}</p>
    </div>
  );
}
