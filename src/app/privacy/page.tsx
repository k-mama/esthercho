import type { Metadata } from "next";
import type { CSSProperties } from "react";

export const metadata: Metadata = {
  title: "Privacy Policy · Esther Cho Journal",
  description: "How Esther Cho Journal uses Instagram account connections and public website information.",
  robots: { index: true, follow: true },
};

const wrap: CSSProperties = { maxWidth: 820, margin: "0 auto", padding: "80px 24px 120px", color: "#21364a", lineHeight: 1.82 };
const section: CSSProperties = { marginTop: 32 };
const heading: CSSProperties = { fontSize: "1.12rem", marginBottom: 8 };
const note: CSSProperties = { color: "#5c6873" };

export default function PrivacyPolicy() {
  return (
    <main style={wrap}>
      <p style={{ letterSpacing: "0.1em", fontSize: 12 }}>ESTHER CHO JOURNAL</p>
      <h1 style={{ fontFamily: "Georgia, serif", fontWeight: 400, fontSize: "clamp(2rem, 5vw, 3.1rem)" }}>Privacy Policy</h1>
      <p style={note}>Effective December 14, 2026 · Last updated December 14, 2026</p>
      <p>Esther Cho Journal is an author website feature operated by Emma Kwon for Esther Cho. It displays the author’s public writing, books and social posts. This policy explains how the website and its optional Instagram account connection handle information.</p>

      <section style={section}>
        <h2 style={heading}>1. Information we handle</h2>
        <p>The public website may process standard technical information needed to serve pages, such as IP addresses, browser details and request logs through its hosting provider, Cloudflare. If the owner of the professional Instagram account <strong>@unniestable</strong> explicitly authorizes a connection, the integration may handle their Instagram account ID, username, authorized public media and post metadata (including image/video links, captions, timestamps and permalinks), an access token, and the connection date.</p>
        <p>We do not request or store Instagram passwords or verification codes. The Meta configuration may list messaging permission, but this Journal integration does not retrieve, display, send or store private Instagram messages.</p>
      </section>

      <section style={section}>
        <h2 style={heading}>2. Purpose and use</h2>
        <p>We use the public account information to verify that the connected account is @unniestable and, when enabled, retrieve its public posts for display in the Journal. The integration is not used to publish posts, manage advertising, delete content or send messages. Public visitors do not have access to the Instagram credentials. We do not sell personal information.</p>
        <p>Instagram content automatic synchronization and a native image-carousel viewer are not guaranteed by connecting the account; these features depend on implementation and platform permissions.</p>
      </section>

      <section style={section}>
        <h2 style={heading}>3. Storage, service providers and security</h2>
        <p>The website is hosted on Cloudflare Pages. If the account connection is completed, the access token and related account metadata are encrypted before storage in a private Cloudflare KV namespace, and the app secret is kept in a server-side secret. Cloudflare may process technical hosting data subject to its own policies. Meta/Instagram processes authorization and account information under its own policies. We do not share the token with public visitors.</p>
      </section>

      <section style={section}>
        <h2 style={heading}>4. Retention and deletion</h2>
        <p>We retain connection information while it is needed to operate the authorized integration, unless the account owner revokes access or requests deletion earlier. The account owner may revoke app access through Meta or Instagram account settings. For removal of stored connection records and related account information, contact <a href="mailto:emmaestro123@gmail.com?subject=Esther%20Cho%20Journal%20data%20deletion">emmaestro123@gmail.com</a>. We will verify the request and remove information we control, subject to applicable legal requirements. See <a href="/data-deletion/">Data deletion instructions</a>.</p>
      </section>

      <section style={section}>
        <h2 style={heading}>5. External links and policy updates</h2>
        <p>Links to Instagram, YouTube and Amazon lead to independently operated services with their own terms and privacy practices. We may update this notice as the website or integration changes, and will post the revised date here.</p>
      </section>

      <section style={section}>
        <h2 style={heading}>6. Contact</h2>
        <p>Website and integration operator: Emma Kwon for Esther Cho · <a href="mailto:emmaestro123@gmail.com">emmaestro123@gmail.com</a></p>
      </section>

      <hr style={{ margin: "48px 0 32px", border: 0, borderTop: "1px solid #dbe2e5" }} />
      <h2 style={{ fontFamily: "Georgia, serif", fontWeight: 400, fontSize: "1.9rem" }}>개인정보처리 안내</h2>
      <p>본 사이트는 조성연 작가의 공식 홈페이지이며, Emma Kwon이 Instagram 연동 기능을 운영합니다. 작가님의 허가를 받은 경우에만 @unniestable 계정의 공개 프로필·게시물 정보와 인증 토큰을 처리합니다. 비밀번호와 인증번호를 수집하지 않으며, 현재 홈페이지의 Instagram 연동 기능은 DM 조회·발송, 광고 운영, 게시물 발행에 사용되지 않습니다.</p>
      <p>연결 정보는 Cloudflare의 비공개 저장소에 암호화하여 보관합니다. 계정 소유자는 언제든지 Meta/Instagram에서 연결 권한을 철회하거나 <a href="mailto:emmaestro123@gmail.com">emmaestro123@gmail.com</a>으로 삭제를 요청할 수 있습니다. 외부 플랫폼은 각자의 개인정보처리방침을 적용합니다.</p>
    </main>
  );
}
