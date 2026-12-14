import { LegalPage, legalPageMetadata } from "@/components/legal-page";

export const metadata = legalPageMetadata("en", "privacy");

export default function EnglishPrivacyRoute() {
  return <LegalPage locale="en" kind="privacy" />;
}
