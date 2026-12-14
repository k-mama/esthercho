import { LegalPage, legalPageMetadata } from "@/components/legal-page";

export const metadata = legalPageMetadata("ko", "privacy");

export default function KoreanPrivacyRoute() {
  return <LegalPage locale="ko" kind="privacy" />;
}
