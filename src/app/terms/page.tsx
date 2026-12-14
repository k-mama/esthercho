import type { Metadata } from "next";
import styles from "../legal-pages.module.css";

export const metadata: Metadata = {
  title: "Terms of Use · Esther Cho Journal",
  description: "Terms for visiting Esther Cho's author website and using the Journal.",
};
export default function TermsOfUse() {
  return (
    <main className={styles.page}>
      <p className={styles.eyebrow}>ESTHER CHO JOURNAL</p>
      <h1>Terms of Use</h1>
      <p>Effective December 14, 2026</p>
      <p>This website shares the work and public creative activities of author Esther Cho. The website and Journal integration are administered by Emma Kwon for the author.</p>
      <h2>Website content</h2>
      <p>Original written, visual and design content is provided for reading and personal reference. Copyright remains with the respective authors and rights holders. Do not reproduce or commercially redistribute protected content without the rights holder’s permission.</p>
      <h2>Social media connections</h2>
      <p>Public Instagram and YouTube links lead to third-party services. An Instagram professional-account connection is optional and must be authorized by the account holder. Authorization may be withdrawn through the relevant Meta/Instagram settings. Access to the Journal or an Instagram connection does not grant the website authority to publish or edit posts without a separately authorized feature.</p>
      <h2>Book purchases and external services</h2>
      <p>Book purchases through Amazon or other merchants are governed by the seller’s own terms and policies. The author website does not process those purchases or control merchant availability, pricing or refund policies.</p>
      <h2>Changes and contact</h2>
      <p>The website may update these terms as its features change. For questions, contact <a href="mailto:emmaestro123@gmail.com">emmaestro123@gmail.com</a>. See also <a href="/privacy/">Privacy Policy</a> and <a href="/data-deletion/">Data Deletion Instructions</a>.</p>
      <hr />
      <h2>이용약관 안내</h2>
      <p>본 홈페이지는 조성연 작가의 작품과 공개 활동을 소개합니다. 콘텐츠의 저작권은 해당 권리자에게 있으며, 별도 허락 없는 상업적 재배포를 허용하지 않습니다. Amazon 등의 외부 구매 서비스에는 각 판매자의 정책이 적용됩니다. Instagram 연결은 계정 소유자가 승인해야 하며 관련 서비스 설정에서 철회할 수 있습니다.</p>
      <p>문의는 <a href="mailto:emmaestro123@gmail.com">emmaestro123@gmail.com</a>으로 보내주세요.</p>
    </main>
  );
}
