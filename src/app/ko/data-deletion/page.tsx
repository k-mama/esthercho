import { LegalPage, legalPageMetadata } from "@/components/legal-page";

export const metadata = legalPageMetadata("ko", "data-deletion");

export default function KoreanDataDeletionRoute() {
  return <LegalPage locale="ko" kind="data-deletion" />;
}
