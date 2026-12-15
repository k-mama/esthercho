import { LegalPage, legalPageMetadata } from "@/components/legal-page";

export const metadata = legalPageMetadata("ko", "terms");

export default function KoreanTermsRoute() {
  return <LegalPage locale="ko" kind="terms" />;
}
