import type { Metadata } from "next";
import { JournalPage } from "@/components/journal-page";
import { journalCopy } from "@/content/journal";
import { createRouteMetadata } from "@/config/route-metadata";

const c = journalCopy.en;
export const metadata: Metadata = {
  title: c.seoTitle,
  description: c.seoDescription,
  ...createRouteMetadata({ title: c.seoTitle, description: c.seoDescription, path: "/journal", locale: "en" }),
};

export default function JournalRoute() {
  return <JournalPage locale="en" />;
}
