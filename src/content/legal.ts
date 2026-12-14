import type { SiteLocale } from "@/config/languages";
import type { LegalCopy, LegalKind } from "./legal-types";
import { legalEn } from "./legal-en";
import { legalKo } from "./legal-ko";
import { legalDe } from "./legal-de";
import { legalEs } from "./legal-es";
import { legalFr } from "./legal-fr";
import { legalIt } from "./legal-it";
import { legalJa } from "./legal-ja";
import { legalPtBr } from "./legal-pt-br";
import { legalZhCn } from "./legal-zh-cn";
import { legalZhTw } from "./legal-zh-tw";

export type { LegalKind, LegalDocument, LegalCopy } from "./legal-types";

export const legalCopy: Record<SiteLocale, LegalCopy> = {
  en: legalEn,
  ko: legalKo,
  de: legalDe,
  es: legalEs,
  fr: legalFr,
  it: legalIt,
  ja: legalJa,
  "pt-br": legalPtBr,
  "zh-cn": legalZhCn,
  "zh-tw": legalZhTw,
};

export const legalKinds = ["privacy", "terms", "data-deletion"] as const satisfies readonly LegalKind[];
export function isLegalKind(value: string): value is LegalKind {
  return value === "privacy" || value === "terms" || value === "data-deletion";
}
