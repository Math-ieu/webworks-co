export interface AppPermission {
  title: string;
  description: string;
}

export interface MobileAppPrivacy {
  slug: "somnia" | "colorflow" | "solva2048";
  privacyPath: string;
  name: string;
  packageId: string;
  type: string;
  shortDesc: string;
  lastUpdated: string;
  localDataDescription: string;
  adFormatsDescription: string;
  adRewardUseCase: string;
  permissions: AppPermission[];
  nonCollectedNote: string;
}

export const MOBILE_APPS_PRIVACY: MobileAppPrivacy[] = [
  {
    slug: "somnia",
    privacyPath: "/politique-de-confidentialite/somnia",
    name: "Somnia",
    packageId: "com.somnia.ambient",
    type: "Mixeur audio & sommeil",
    shortDesc:
      "Application de mixage d'ambiances sonores et d'aide à la relaxation et au sommeil.",
    lastUpdated: "Novembre 2026",
    localDataDescription:
      "Vos mix audio personnalisés, favoris sonores, réglages de volume par piste, minuteur de sommeil et préférences de langue sont enregistrés exclusivement en local sur votre appareil. Aucune donnée audio ou habitude d'écoute n'est transmise vers nos serveurs.",
    adFormatsDescription:
      "bannières discrètes, annonces à l'ouverture et vidéos récompensées optionnelles",
    adRewardUseCase:
      "débloquer temporairement des sons ou fonctionnalités premium d'ambiance sonore",
    permissions: [
      {
        title: "Accès Internet et état du réseau",
        description:
          "Utilisé uniquement pour le chargement des annonces publicitaires Google AdMob et la vérification de la connectivité.",
      },
      {
        title: "Service de lecture média au premier plan (Foreground Service) & Notifications",
        description:
          "Utilisé exclusivement pour maintenir la lecture continue de vos ambiances sonores en arrière-plan ou lorsque l'écran est verrouillé, et pour afficher les contrôles de lecture (lecture/pause/arrêt) dans la barre de notifications.",
      },
    ],
    nonCollectedNote:
      "Somnia n'accède ni à votre microphone (aucun enregistrement audio), ni à votre appareil photo, ni à vos contacts, ni à votre position GPS précise.",
  },
  {
    slug: "colorflow",
    privacyPath: "/politique-de-confidentialite/colorflow",
    name: "ColorFlow Sort Master",
    packageId: "com.colorflow.sortmaster",
    type: "Jeu de réflexion mobile",
    shortDesc:
      "Jeu de puzzle et de tri logique par couleurs conçu pour stimuler la réflexion.",
    lastUpdated: "Novembre 2026",
    localDataDescription:
      "Votre progression dans les niveaux, meilleurs scores, statistiques de jeu, paramètres sonores/haptiques et préférences de langue sont sauvegardés localement sur votre appareil et ne sont jamais envoyés à un serveur externe par Webworks & Consulting.",
    adFormatsDescription:
      "bannières, annonces interstitielles/à l'ouverture et vidéos récompensées optionnelles",
    adRewardUseCase:
      "obtenir des coups supplémentaires, des tubes bonus ou des indices en cours de partie",
    permissions: [
      {
        title: "Accès Internet et état du réseau",
        description:
          "Indispensable pour charger et afficher les annonces Google AdMob ainsi que les fenêtres de consentement Google UMP.",
      },
    ],
    nonCollectedNote:
      "ColorFlow Sort Master n'accède ni à votre caméra, ni à votre microphone, ni à vos fichiers personnels, ni à vos contacts, ni à votre géolocalisation GPS.",
  },
  {
    slug: "solva2048",
    privacyPath: "/politique-de-confidentialite",
    name: "Solva 2048",
    packageId: "com.solva.solva2048",
    type: "Jeu de puzzle numérique",
    shortDesc:
      "Jeu de logique et de combinaison numérique 2048 fluide et accessible hors connexion.",
    lastUpdated: "Novembre 2026",
    localDataDescription:
      "L'état de votre grille en cours, votre meilleur score, vos préférences visuelles et paramètres de langue sont stockés uniquement sur votre appareil afin de préserver votre partie entre deux sessions.",
    adFormatsDescription:
      "bannières, annonces interstitielles/à l'ouverture et vidéos récompensées optionnelles",
    adRewardUseCase:
      "annuler un déplacement ou poursuivre une partie en jeu",
    permissions: [
      {
        title: "Accès Internet et état du réseau",
        description:
          "Utilisé uniquement pour le chargement des annonces Google AdMob et l'affichage du formulaire de consentement RGPD (UMP). Le jeu reste jouable hors connexion.",
      },
    ],
    nonCollectedNote:
      "Solva 2048 ne demande aucun accès à votre appareil photo, microphone, carnet d'adresses ou localisation GPS.",
  },
];

export function getMobileAppPrivacyBySlug(slug: string): MobileAppPrivacy | undefined {
  return MOBILE_APPS_PRIVACY.find((app) => app.slug === slug);
}
