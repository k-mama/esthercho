import type { LegalCopy } from "./legal-types";

export const legalEn: LegalCopy = {
  eyebrow: "ESTHER CHO JOURNAL",
  nav: { privacy: "Privacy Policy", terms: "Terms of Use", "data-deletion": "Data Deletion Instructions" },
  privacy: {
    title: "Privacy Policy",
    description: "How Esther Cho Journal handles website information and authorized Instagram connections.",
    effective: "Effective December 14, 2026",
    updated: "Last updated December 15, 2026",
    intro: ["Esther Cho Journal is a feature of Esther Cho’s official author website, operated by Emma Kwon for the author. The site presents her public writing, books and social posts. This policy describes how the website and its optional Instagram account connection handle information."],
    sections: [
      { heading: "1. Information we handle", paragraphs: [
        "To serve public pages, the website and its Cloudflare hosting service may process ordinary technical information such as IP addresses, browser details and request logs. If the owner of the professional Instagram account @unniestable explicitly authorizes a connection, the integration may process the account ID, username, permitted public media and post information (including image or video links, captions, dates and permalinks), an access token and the connection date.",
        "We do not ask for or store Instagram passwords or verification codes. Although the Meta configuration may show a messaging permission, the current Journal integration does not access, display, send or store private Instagram messages."
      ]},
      { heading: "2. Purpose and use", paragraphs: [
        "We use account information to confirm that the authorized account is @unniestable and, if the feature is enabled, retrieve its public posts for display in the Journal. This integration is not used to publish posts, manage advertisements, delete Instagram content or send messages. Website visitors cannot access the Instagram credentials. We do not sell personal information.",
        "Connecting the account alone does not guarantee automatic synchronization of Instagram posts or an on-site image-carousel viewer. Those functions depend on implementation and platform permissions."
      ]},
      { heading: "3. Storage, service providers and security", paragraphs: [
        "The site runs on Cloudflare Pages. If the Instagram connection is completed, its access token and related account information are encrypted before being stored in a private Cloudflare KV namespace; the app secret is kept as a server-side secret. Cloudflare may process technical hosting data under its policies, and Meta/Instagram handles authorization and account data under its own policies. We do not disclose the token to public visitors."
      ]},
      { heading: "4. Retention and deletion", paragraphs: [
        "Connection information is kept while needed for the authorized integration, unless the account owner withdraws authorization or requests earlier deletion. The owner can revoke app access in Meta or Instagram settings. To request removal of connection records and related data under our control, email emmaestro123@gmail.com. We verify the request and remove applicable data, subject to legal obligations. See the Data Deletion Instructions."
      ]},
      { heading: "5. External links and updates", paragraphs: [
        "Instagram, YouTube and Amazon links open services run by third parties, each with its own terms and privacy practices. We may revise this notice as the website or its integration changes and will show the updated date on this page."
      ]},
      { heading: "6. Contact", paragraphs: [
        "Website and Instagram integration operator: Emma Kwon, on behalf of Esther Cho. Contact: emmaestro123@gmail.com."
      ]}
    ]
  },
  terms: {
    title: "Terms of Use",
    description: "Terms for using Esther Cho’s author website and its Journal.",
    effective: "Effective December 14, 2026",
    intro: ["This website presents the works and public creative activities of author Esther Cho. Emma Kwon administers the website and Journal integration for the author."],
    sections: [
      { heading: "Website content", paragraphs: [
        "Original texts, images and designs are provided for reading and personal reference. Copyright remains with the relevant authors and rights holders. Protected content may not be reproduced or redistributed commercially without permission from the rights holder."
      ]},
      { heading: "Social media connections", paragraphs: [
        "Links to public Instagram and YouTube content lead to third-party services. Connecting a professional Instagram account is optional and requires the account owner’s authorization; it can be revoked through Meta or Instagram settings. Visiting the Journal or authorizing a connection does not, by itself, permit the website to publish or edit Instagram posts."
      ]},
      { heading: "Book purchases and external services", paragraphs: [
        "Purchases through Amazon and other retailers are subject to those sellers’ terms and policies. This author website does not process such payments or control sellers’ pricing, availability, delivery or refunds."
      ]},
      { heading: "Changes and contact", paragraphs: [
        "These terms may be revised when website features change. Questions may be sent to emmaestro123@gmail.com. Related information is available in the Privacy Policy and Data Deletion Instructions."
      ]}
    ]
  },
  "data-deletion": {
    title: "Data Deletion Instructions",
    description: "How to withdraw Instagram authorization and request deletion of Journal connection data.",
    intro: [
      "If you authorized the professional Instagram account @unniestable to connect to Esther Cho Journal, you can withdraw that access at any time through Meta or Instagram account settings, under Apps and Websites or business integrations where available.",
      "To request deletion of access tokens, account identifiers or other connection information stored by this website, email emmaestro123@gmail.com with the subject “Esther Cho Journal data deletion”. Include the Instagram username, but do not send passwords, verification codes or access tokens. We will verify ownership and remove the information under our control, subject to applicable legal obligations.",
      "Deleting information stored by this website does not delete the Instagram account or its posts. To remove Instagram posts, use Instagram’s own account controls."
    ],
    sections: []
  }
};
