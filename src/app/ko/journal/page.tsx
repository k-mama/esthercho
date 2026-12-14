import type { Metadata } from "next";
import { JournalPage } from "@/components/journal-page";
import { journalCopy } from "@/content/journal";
import { createRouteMetadata } from "@/config/route-metadata";

const c = journalCopy.ko;
export const metadata: Metadata = {
  title: c.seoTitle,
  description: c.seoDescription,
  ...createRouteMetadata({ title: c.seoTitle, description: c.seoDescription, path: "/journal", locale: "ko" }),
};

export default function KoreanJournalRoute() {
  return <JournalPage locale="ko" />;
}
