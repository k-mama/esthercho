import type { LegalCopy } from "./legal-types";

export const legalFr: LegalCopy = {
  eyebrow: "ESTHER CHO JOURNAL",
  nav: { privacy: "Politique de confidentialité", terms: "Conditions d’utilisation", "data-deletion": "Suppression des données" },
  privacy: {
    title: "Politique de confidentialité",
    description: "Comment le site d’Esther Cho et la connexion Instagram traitent les informations.",
    effective: "En vigueur depuis le 14 décembre 2026",
    updated: "Dernière mise à jour le 15 décembre 2026",
    intro: ["Esther Cho Journal est une rubrique du site officiel de l’autrice Esther Cho, administrée pour son compte par Emma Kwon. Le site présente ses écrits, ses livres et ses publications publiques sur les réseaux sociaux. Cette politique explique le traitement des informations lié au site et à la connexion facultative d’un compte Instagram."],
    sections: [
      { heading: "1. Informations traitées", paragraphs: [
        "Pour afficher les pages publiques, le site et son hébergeur Cloudflare peuvent traiter des données techniques habituelles, notamment les adresses IP, les informations du navigateur et les journaux de requêtes. Si la personne titulaire du compte Instagram professionnel @unniestable autorise expressément la connexion, l’intégration peut traiter l’identifiant du compte, le nom d’utilisateur, les médias publics autorisés et les informations des publications (liens vers les images et vidéos, légendes, dates et liens permanents), un jeton d’accès et la date de connexion.",
        "Nous ne demandons ni ne conservons les mots de passe Instagram ou les codes de vérification. Même si la configuration Meta affiche une autorisation liée aux messages, l’intégration actuelle de Journal ne consulte, n’affiche, n’envoie et ne conserve aucun message privé Instagram."
      ]},
      { heading: "2. Finalités et utilisation", paragraphs: [
        "Les informations du compte servent à vérifier que le compte autorisé est bien @unniestable et, lorsque la fonction est activée, à récupérer ses publications publiques pour les afficher dans Journal. Cette intégration ne permet pas de publier des contenus, de gérer des publicités, de supprimer des publications Instagram ou d’envoyer des messages. Les visiteurs n’ont pas accès aux identifiants de connexion Instagram. Nous ne vendons pas de données personnelles.",
        "La simple connexion du compte ne garantit ni la synchronisation automatique des publications Instagram ni l’existence d’une galerie d’images à faire défiler sur le site. Ces fonctions dépendent de leur mise en œuvre et des autorisations accordées par la plateforme."
      ]},
      { heading: "3. Stockage, prestataires et sécurité", paragraphs: [
        "Le site est hébergé sur Cloudflare Pages. Si la connexion Instagram est finalisée, le jeton d’accès et les informations de compte associées sont chiffrés avant leur stockage dans un espace privé Cloudflare KV ; le secret de l’application est conservé uniquement côté serveur. Cloudflare peut traiter des données techniques d’hébergement selon ses propres règles. Meta et Instagram traitent l’autorisation et les données du compte selon leurs politiques respectives. Le jeton n’est pas divulgué aux visiteurs."
      ]},
      { heading: "4. Conservation et suppression", paragraphs: [
        "Les informations de connexion sont conservées tant qu’elles sont nécessaires à l’intégration autorisée, sauf retrait préalable de l’autorisation ou demande de suppression. La personne titulaire du compte peut révoquer l’accès de l’application dans les paramètres de Meta ou d’Instagram. Pour demander la suppression des enregistrements de connexion et des données associées que nous contrôlons, écrivez à emmaestro123@gmail.com. Nous vérifions la demande et supprimons les données concernées sous réserve des obligations légales applicables. Consultez également la rubrique Suppression des données."
      ]},
      { heading: "5. Liens externes et mises à jour", paragraphs: [
        "Les liens vers Instagram, YouTube et Amazon mènent à des services exploités par des tiers, soumis à leurs propres conditions et politiques de confidentialité. Nous pouvons modifier cette notice si le site ou son intégration évolue, et nous indiquerons la date de mise à jour sur cette page."
      ]},
      { heading: "6. Contact", paragraphs: [
        "Emma Kwon assure la gestion du site et de la connexion Instagram pour le compte d’Esther Cho. Adresse de contact : emmaestro123@gmail.com."
      ]}
    ]
  },
  terms: {
    title: "Conditions d’utilisation",
    description: "Conditions d’utilisation du site officiel d’Esther Cho et de son Journal.",
    effective: "En vigueur depuis le 14 décembre 2026",
    intro: ["Ce site présente les œuvres et les activités créatives publiques de l’autrice Esther Cho. Emma Kwon en administre le contenu et l’intégration Journal pour le compte de l’autrice."],
    sections: [
      { heading: "Contenu du site", paragraphs: [
        "Les textes, visuels et créations graphiques originaux sont proposés pour la lecture et la consultation personnelle. Les droits d’auteur restent la propriété de leurs titulaires respectifs. Toute reproduction ou redistribution commerciale d’un contenu protégé nécessite l’autorisation de la personne détenant les droits."
      ]},
      { heading: "Connexions aux réseaux sociaux", paragraphs: [
        "Les liens vers des contenus publics Instagram et YouTube renvoient à des services tiers. La connexion d’un compte Instagram professionnel est facultative et exige l’accord de sa personne titulaire, qui peut le retirer dans les paramètres Meta ou Instagram. La consultation du Journal ou l’autorisation de connexion n’accorde pas à elle seule au site le droit de publier ou modifier des contenus Instagram."
      ]},
      { heading: "Achats de livres et services externes", paragraphs: [
        "Les achats effectués sur Amazon ou auprès d’autres vendeurs relèvent de leurs propres conditions et politiques. Ce site d’autrice ne traite pas les paiements correspondants et ne contrôle ni les prix, ni la disponibilité, ni la livraison, ni les remboursements des vendeurs."
      ]},
      { heading: "Modifications et contact", paragraphs: [
        "Ces conditions peuvent être modifiées lorsque les fonctions du site évoluent. Pour toute question, écrivez à emmaestro123@gmail.com. Vous trouverez des informations complémentaires dans la Politique de confidentialité et la rubrique Suppression des données."
      ]}
    ]
  },
  "data-deletion": {
    title: "Suppression des données",
    description: "Comment révoquer l’accès Instagram et demander la suppression des données de connexion à Journal.",
    intro: [
      "Si vous avez autorisé la connexion du compte Instagram professionnel @unniestable à Esther Cho Journal, vous pouvez révoquer cet accès à tout moment dans les paramètres Meta ou Instagram, sous « Applications et sites web » ou « Intégrations professionnelles » lorsque ces rubriques sont disponibles.",
      "Pour demander la suppression de jetons d’accès, d’identifiants de compte ou d’autres informations de connexion conservées par ce site, envoyez un courriel à emmaestro123@gmail.com avec pour objet « Esther Cho Journal data deletion ». Indiquez le nom d’utilisateur Instagram, mais ne transmettez ni mot de passe, ni code de vérification, ni jeton d’accès. Nous vérifierons que la demande provient de la personne titulaire du compte et supprimerons les données sous notre contrôle, sous réserve des obligations légales applicables.",
      "La suppression des données conservées sur ce site ne supprime ni le compte Instagram ni ses publications. Pour retirer des publications, utilisez les outils prévus par Instagram."
    ],
    sections: []
  }
};
