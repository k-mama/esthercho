import { LegalPage, legalPageMetadata } from "@/components/legal-page";

export const metadata = legalPageMetadata("en", "terms");

export default function EnglishTermsRoute() {
  return <LegalPage locale="en" kind="terms" />;
}
