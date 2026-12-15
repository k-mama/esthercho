import type { Metadata } from "next";
import { InternationalPage } from "@/components/international-pages";
import { JournalPage } from "@/components/journal-page";
import { LegalPage, legalPageMetadata } from "@/components/legal-page";
import { isLegalKind } from "@/content/legal";
import { journalCopy } from "@/content/journal";
import { translationLocales, localizedHref, supportedLocales, htmlLanguage, type TranslationLocale } from "@/config/languages";
import { translations } from "@/content/international";
import { editorial } from "@/content/editorial-locales";
const sections=["stories","books","journal","studio","about","notes","archive","privacy","terms","data-deletion"] as const;
type Section=(typeof sections)[number];
export const dynamicParams=false;
export function generateStaticParams(){
  return translationLocales.flatMap(lang=>sections.map(section=>({lang,section})));
}
export async function generateMetadata({params}:{params:Promise<{lang:TranslationLocale;section:Section}>}):Promise<Metadata>{
  const {lang,section}=await params;
  if (isLegalKind(section)) return legalPageMetadata(lang, section);
  const t=translations[lang];
  const titles={stories:t.storiesTitle,books:editorial[lang].books.heroTitle,journal:journalCopy[lang].seoTitle,studio:t.studioTitle,about:t.aboutTitle,notes:t.notesTitle,archive:t.archiveTitle};
  const desc={stories:t.storiesLead,books:t.booksLead,journal:journalCopy[lang].seoDescription,studio:t.studioLead,about:t.aboutLead,notes:t.notesLead,archive:t.archiveLead};
  return {title:titles[section],description:desc[section],
    openGraph:{type:"website",title:titles[section],description:desc[section],url:localizedHref(lang,`/${section}`),siteName:"Esther Cho"},
    twitter:{card:"summary_large_image",title:titles[section],description:desc[section]},
    alternates:{canonical:localizedHref(lang,`/${section}`),
      languages:Object.fromEntries(supportedLocales.map(locale=>[htmlLanguage(locale),localizedHref(locale,`/${section}`)]))}};
}
export default async function InternationalSection({params}:{params:Promise<{lang:TranslationLocale;section:Section}>}){
  const {lang,section}=await params;
  if (isLegalKind(section)) return <div lang={htmlLanguage(lang)}><LegalPage locale={lang} kind={section} /></div>;
  if (section === "journal") return <div lang={htmlLanguage(lang)}><JournalPage locale={lang} /></div>;
  return <div lang={htmlLanguage(lang)}><InternationalPage locale={lang} section={section}/></div>;
}
