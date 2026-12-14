import type { LegalCopy } from "./legal-types";

export const legalZhTw: LegalCopy = {
  eyebrow: "ESTHER CHO JOURNAL",
  nav: { privacy: "隱私權政策", terms: "使用條款", "data-deletion": "資料刪除說明" },
  privacy: {
    title: "隱私權政策",
    description: "Esther Cho 官方網站與 Instagram 帳號連結功能的資料處理說明。",
    effective: "生效日期：2026年12月14日",
    updated: "最後更新：2026年12月14日",
    intro: ["Esther Cho Journal 是作家 Esther Cho 官方網站的一個專區，由 Emma Kwon 代表作家管理。網站介紹作家公開發表的文章、書籍與社群媒體貼文。本政策說明網站及可選擇使用的 Instagram 帳號連結功能如何處理相關資訊。"],
    sections: [
      { heading: "1. 我們處理的資訊", paragraphs: [
        "為提供公開網頁，網站及其託管服務供應商 Cloudflare 可能處理 IP 位址、瀏覽器資訊與請求紀錄等一般技術資料。若 Instagram 專業帳號 @unniestable 的持有人明確授權連結，我們可能處理帳號 ID、使用者名稱、獲准存取的公開圖片和影片及貼文資訊（包括圖片或影片連結、文字說明、發佈日期和永久連結）、存取權杖，以及連結日期。",
        "我們不會要求或儲存 Instagram 密碼與驗證碼。雖然 Meta 的設定中可能顯示訊息相關權限，但目前 Journal 的連結功能不會讀取、顯示、傳送或儲存 Instagram 私人訊息。"
      ]},
      { heading: "2. 處理目的與使用方式", paragraphs: [
        "我們使用帳號資訊確認已授權的帳號為 @unniestable，並在功能啟用時取得該帳號的公開貼文，以便在 Journal 展示。本連結功能不會用於發佈貼文、管理廣告、刪除 Instagram 內容或傳送訊息。一般訪客無法取得 Instagram 的登入憑證。我們不會販售個人資料。",
        "僅完成帳號連結，不代表 Instagram 貼文一定會自動同步，也不保證網站會提供可滑動瀏覽的圖片藝廊。相關功能是否提供，取決於實際開發狀況與平台授予的權限。"
      ]},
      { heading: "3. 儲存位置、服務供應商與安全", paragraphs: [
        "網站託管於 Cloudflare Pages。若 Instagram 帳號連結完成，存取權杖及相關帳號資訊會先加密，再儲存於私有的 Cloudflare KV 命名空間；應用程式密鑰僅存放於伺服器端。Cloudflare 可能依其政策處理託管服務所需的技術資料，而 Meta 與 Instagram 則依各自的政策處理授權及帳號資訊。我們不會向網站訪客公開存取權杖。"
      ]},
      { heading: "4. 保存期間與刪除", paragraphs: [
        "我們僅在維持已授權連結功能所需的期間保存連結資訊；帳號持有人提前撤銷授權或要求刪除時則不在此限。持有人可透過 Meta 或 Instagram 的設定撤銷應用程式存取權限。若要刪除由我們管理的連結紀錄及相關資料，請寄信至 emmaestro123@gmail.com。我們會核實申請，並在符合適用法律義務的前提下刪除相關資訊。詳情請參閱《資料刪除說明》。"
      ]},
      { heading: "5. 外部連結與政策更新", paragraphs: [
        "Instagram、YouTube 和 Amazon 的連結會導向第三方經營的服務，各服務皆有自己的使用條款與隱私權政策。如果網站或連結功能有變更，我們可能修訂本說明，並在此頁面註明更新日期。"
      ]},
      { heading: "6. 聯絡方式", paragraphs: [
        "Emma Kwon 代表 Esther Cho 負責網站及 Instagram 連結功能的管理。聯絡信箱：emmaestro123@gmail.com。"
      ]}
    ]
  },
  terms: {
    title: "使用條款",
    description: "Esther Cho 作家官方網站與 Journal 的使用條款。",
    effective: "生效日期：2026年12月14日",
    intro: ["本網站介紹作家 Esther Cho 的作品與公開創作活動。Emma Kwon 代表作家管理網站及 Journal 連結功能。"],
    sections: [
      { heading: "網站內容", paragraphs: [
        "原創文字、圖片與設計作品僅供閱讀及個人參考。著作權仍歸各作者及相關權利人所有。未經權利人同意，不得複製受著作權保護的內容，或將其用於商業性再散布。"
      ]},
      { heading: "社群媒體連結", paragraphs: [
        "公開的 Instagram 與 YouTube 內容連結會導向第三方服務。連結 Instagram 專業帳號屬自願選擇，必須取得帳號持有人授權；持有人可在 Meta 或 Instagram 設定中撤銷授權。瀏覽 Journal 或同意連結帳號，本身並不授予網站發佈或編輯 Instagram 貼文的權限。"
      ]},
      { heading: "書籍購買與外部服務", paragraphs: [
        "透過 Amazon 或其他零售商購買書籍時，適用各賣家的條款與政策。本作家網站不直接處理此類付款，也不負責控制賣家的價格、庫存、配送或退款。"
      ]},
      { heading: "條款變更與聯絡", paragraphs: [
        "網站功能改變時，本條款也可能更新。如有疑問，請寄信至 emmaestro123@gmail.com。相關資訊可參閱《隱私權政策》與《資料刪除說明》。"
      ]}
    ]
  },
  "data-deletion": {
    title: "資料刪除說明",
    description: "如何撤銷 Instagram 授權及申請刪除 Journal 儲存的帳號連結資料。",
    intro: [
      "如果您曾授權將 Instagram 專業帳號 @unniestable 連結至 Esther Cho Journal，可隨時在 Meta 或 Instagram 的帳號設定中撤銷存取權限。相關選項可能位於「應用程式和網站」或企業整合設定，實際選單依平台提供的功能而定。",
      "如要刪除本網站儲存的存取權杖、帳號識別資訊或其他連結資料，請寄信至 emmaestro123@gmail.com，主旨請填寫「Esther Cho Journal data deletion」。請提供 Instagram 使用者名稱，但不要寄送密碼、驗證碼或存取權杖。我們將確認帳號持有人身分，並在遵守適用法律義務的前提下刪除由我們管理的相關資料。",
      "刪除儲存在本網站的資料，不會刪除 Instagram 帳號或原有貼文。若要移除 Instagram 貼文，請使用 Instagram 平台提供的管理功能。"
    ],
    sections: []
  }
};
