import type { LegalCopy } from "./legal-types";

export const legalZhCn: LegalCopy = {
  eyebrow: "ESTHER CHO JOURNAL",
  nav: { privacy: "隐私政策", terms: "使用条款", "data-deletion": "数据删除说明" },
  privacy: {
    title: "隐私政策",
    description: "Esther Cho 官方网站及 Instagram 账号关联功能的信息处理说明。",
    effective: "生效日期：2026年12月14日",
    updated: "最后更新：2026年12月14日",
    intro: ["Esther Cho Journal 是作家 Esther Cho 官方网站的一个栏目，由 Emma Kwon 代表作家负责运营。网站展示作家公开发表的文章、书籍及社交媒体帖子。本政策说明网站及可选的 Instagram 账号关联功能如何处理相关信息。"],
    sections: [
      { heading: "1. 我们处理的信息", paragraphs: [
        "为提供公开网页，网站及其托管服务商 Cloudflare 可能处理 IP 地址、浏览器信息和请求日志等常规技术信息。如果 Instagram 专业账号 @unniestable 的所有者明确授权关联，我们可能处理账号 ID、用户名、获准访问的公开图片和视频及帖子信息（包括图片或视频链接、文字说明、发布日期和永久链接）、访问令牌以及关联日期。",
        "我们不会要求或存储 Instagram 密码及验证码。虽然 Meta 的配置中可能显示消息相关权限，但目前的 Journal 关联功能不会读取、显示、发送或保存 Instagram 私信。"
      ]},
      { heading: "2. 处理目的与使用方式", paragraphs: [
        "我们使用账号信息来确认获授权的账号是 @unniestable，并在相关功能启用时获取其公开帖子，在 Journal 中展示。本关联功能不用于发布帖子、管理广告、删除 Instagram 内容或发送消息。网站访客无法获取 Instagram 的身份验证凭据。我们不会出售个人信息。",
        "仅仅完成账号关联，并不意味着 Instagram 帖子会自动同步，也不保证网站提供可滑动浏览的图片画廊。这些功能是否可用取决于实际开发情况以及平台授予的权限。"
      ]},
      { heading: "3. 存储位置、服务商与安全", paragraphs: [
        "网站托管于 Cloudflare Pages。如果 Instagram 关联成功，访问令牌及相关账号信息会在加密后存入私有 Cloudflare KV 命名空间；应用密钥仅保存在服务器端。Cloudflare 可能依据其政策处理托管所需的技术信息，Meta 和 Instagram 则依照各自政策处理授权及账号信息。我们不会向网站访客公开访问令牌。"
      ]},
      { heading: "4. 保存期限与删除", paragraphs: [
        "我们仅在获授权的关联功能需要时保存关联信息；账号所有者提前撤销授权或要求删除的情况除外。所有者可在 Meta 或 Instagram 设置中撤销应用访问权限。如需删除由我们管理的关联记录和相关数据，请发送邮件至 emmaestro123@gmail.com。我们会核实请求，并在适用法律义务允许的范围内删除相关数据。详情请参阅《数据删除说明》。"
      ]},
      { heading: "5. 外部链接与政策更新", paragraphs: [
        "指向 Instagram、YouTube 和 Amazon 的链接会打开第三方运营的服务，这些服务有各自的使用条款和隐私政策。如果网站或其关联功能发生变化，我们可能更新本说明，并在本页面标明更新日期。"
      ]},
      { heading: "6. 联系方式", paragraphs: [
        "Emma Kwon 代表 Esther Cho 负责网站及 Instagram 关联功能的运营。联系邮箱：emmaestro123@gmail.com。"
      ]}
    ]
  },
  terms: {
    title: "使用条款",
    description: "Esther Cho 作家官方网站及 Journal 的使用条款。",
    effective: "生效日期：2026年12月14日",
    intro: ["本网站介绍作家 Esther Cho 的作品及公开创作活动。Emma Kwon 代表作家管理网站及 Journal 关联功能。"],
    sections: [
      { heading: "网站内容", paragraphs: [
        "原创文字、图片及设计作品仅供阅读和个人参考。版权归各自的作者和权利人所有。未经权利人许可，不得复制受版权保护的内容或将其用于商业性再分发。"
      ]},
      { heading: "社交媒体关联", paragraphs: [
        "公开的 Instagram 和 YouTube 内容链接指向第三方服务。关联 Instagram 专业账号属于自愿选择，须经账号所有者授权；所有者可在 Meta 或 Instagram 设置中撤销授权。访问 Journal 或批准账号关联，并不自动赋予本网站发布或编辑 Instagram 帖子的权限。"
      ]},
      { heading: "书籍购买及外部服务", paragraphs: [
        "通过 Amazon 或其他零售商购买书籍时，适用相应销售方的条款与政策。本作家网站不直接处理此类付款，也不控制销售方的价格、库存、配送或退款。"
      ]},
      { heading: "条款变更与联系", paragraphs: [
        "网站功能调整后，本条款可能相应更新。如有疑问，请联系 emmaestro123@gmail.com。更多信息可参阅《隐私政策》和《数据删除说明》。"
      ]}
    ]
  },
  "data-deletion": {
    title: "数据删除说明",
    description: "如何撤销 Instagram 授权以及申请删除 Journal 保存的账号关联数据。",
    intro: [
      "如果您曾授权将 Instagram 专业账号 @unniestable 关联至 Esther Cho Journal，可随时在 Meta 或 Instagram 的账号设置中撤销访问权限。相关选项可能位于“应用和网站”或企业集成设置中，具体以平台实际提供的菜单为准。",
      "如需删除本网站保存的访问令牌、账号标识符或其他关联数据，请向 emmaestro123@gmail.com 发送邮件，主题注明“Esther Cho Journal data deletion”。请提供 Instagram 用户名，但不要发送密码、验证码或访问令牌。我们将核实账号所有权，并在履行适用法律义务的前提下删除由我们控制的相关信息。",
      "删除本网站保存的数据不会删除 Instagram 账号或其原有帖子。如需删除 Instagram 帖子，请使用 Instagram 平台自身的管理功能。"
    ],
    sections: []
  }
};
