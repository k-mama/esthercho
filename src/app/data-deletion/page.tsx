import type { Metadata } from "next";
import type { CSSProperties } from "react";

export const metadata: Metadata = {
  title: "Data Deletion · Esther Cho Journal",
  description: "How to revoke Instagram access and request removal of Esther Cho Journal account connection data.",
};
const wrap: CSSProperties = { maxWidth: 800, margin: "0 auto", padding: "80px 24px 120px", lineHeight: 1.9, color: "#21364a" };
export default function DataDeletion() {
  return (
    <main style={wrap}>
      <p style={{ letterSpacing: "0.1em", fontSize: 12 }}>ESTHER CHO JOURNAL</p>
      <h1 style={{ fontFamily: "Georgia, serif", fontWeight: 400, fontSize: "clamp(2rem, 5vw, 3rem)" }}>Data Deletion Instructions</h1>
      <p>If you authorized the Instagram professional account <strong>@unniestable</strong> to connect with Esther Cho Journal, you may revoke access at any time in Meta or Instagram account settings under Apps and Websites / business integrations, when available.</p>
      <p>To request removal of access tokens, account identifiers and other account-connection data stored by this website, email <a href="mailto:emmaestro123@gmail.com?subject=Esther%20Cho%20Journal%20data%20deletion">emmaestro123@gmail.com</a> with the subject “Esther Cho Journal data deletion”. Identify the Instagram username but <strong>do not send passwords, verification codes or access tokens</strong>. We will verify account ownership and remove data under our control, subject to applicable legal requirements.</p>
      <p>Removing website-stored data does not delete content from Instagram itself. To remove Instagram posts, use Instagram account controls.</p>
      <h2 style={{ marginTop: 36 }}>정보 삭제 요청 안내</h2>
      <p>Instagram 연동 권한은 Meta 또는 Instagram의 앱 및 웹사이트 설정에서 철회하실 수 있습니다. 홈페이지에 보관된 연동 토큰과 계정 식별정보 삭제를 요청하시려면 <a href="mailto:emmaestro123@gmail.com">emmaestro123@gmail.com</a>으로 연락해 주세요. 비밀번호나 인증번호는 보내지 마세요. 본 삭제 요청은 Instagram 계정이나 게시물 자체를 삭제하지 않습니다.</p>
      <p><a href="/privacy/">Privacy Policy / 개인정보처리 안내</a></p>
    </main>
  );
}
