import type { MetadataRoute } from "next";
import { supportedLocales, localizedHref, htmlLanguage } from "@/config/languages";
export const dynamic = "force-static";
const siteUrl = "https://esthercho.pages.dev";
const translatedPaths = ["", "/about", "/archive", "/books", "/journal", "/notes", "/stories", "/studio", "/privacy", "/terms", "/data-deletion"];
const storyPaths = ["/stories/my-father-dreamed-of-a-tiger", "/stories/the-youngest-daughter-in-every-house"];
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...translatedPaths, ...storyPaths];
  return pages.flatMap(path => {
    const languages = Object.fromEntries(supportedLocales.map(locale => [
      htmlLanguage(locale), `${siteUrl}${localizedHref(locale,path)}`
    ]));
    return supportedLocales.map(locale => ({
      url: `${siteUrl}${localizedHref(locale,path)}`,
      alternates: {languages},
    }));
  });
}
