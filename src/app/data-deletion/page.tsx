import { LegalPage, legalPageMetadata } from "@/components/legal-page";

export const metadata = legalPageMetadata("en", "data-deletion");

export default function EnglishDataDeletionRoute() {
  return <LegalPage locale="en" kind="data-deletion" />;
}
