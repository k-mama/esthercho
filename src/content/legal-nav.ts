import type { SiteLocale } from "@/config/languages";
import type { LegalKind } from "./legal-types";

/** Footer-only labels: keep full legal document text out of the client bundle. */
export const legalNav: Record<SiteLocale, Record<LegalKind, string>> = {
  en: { privacy: "Privacy", terms: "Terms", "data-deletion": "Data deletion" },
  ko: { privacy: "개인정보처리방침", terms: "이용약관", "data-deletion": "정보 삭제" },
  de: { privacy: "Datenschutz", terms: "Nutzungsbedingungen", "data-deletion": "Datenlöschung" },
  es: { privacy: "Privacidad", terms: "Condiciones de uso", "data-deletion": "Eliminar datos" },
  fr: { privacy: "Confidentialité", terms: "Conditions d’utilisation", "data-deletion": "Suppression des données" },
  it: { privacy: "Privacy", terms: "Condizioni d’uso", "data-deletion": "Eliminazione dei dati" },
  ja: { privacy: "プライバシー", terms: "利用規約", "data-deletion": "データ削除" },
  "pt-br": { privacy: "Privacidade", terms: "Termos de Uso", "data-deletion": "Exclusão de dados" },
  "zh-cn": { privacy: "隐私政策", terms: "使用条款", "data-deletion": "数据删除" },
  "zh-tw": { privacy: "隱私權政策", terms: "使用條款", "data-deletion": "資料刪除" },
};
