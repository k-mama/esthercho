/**
 * Public author website legal-information copy.
 * Source of truth: initial English /privacy, /terms, /data-deletion pages (2026-12-14).
 * Content describes current implementation, not legal certification or a shopping policy.
 */
export type LegalKind = "privacy" | "terms" | "data-deletion";
export type LegalSection = { heading: string; paragraphs: string[] };
export type LegalDocument = {
  title: string;
  description: string;
  effective?: string;
  updated?: string;
  intro: string[];
  sections: LegalSection[];
};
export type LegalCopy = {
  eyebrow: string;
  nav: Record<LegalKind, string>;
  privacy: LegalDocument;
  terms: LegalDocument;
  "data-deletion": LegalDocument;
};
