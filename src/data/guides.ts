export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideArticle {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  readingTime: string;
  publishedAt: string;
  updatedAt: string;
  relatedServiceHref: string;
  relatedServiceLabel: string;
  intro: string;
  sections: GuideSection[];
  keyTakeaway: string;
}

export const guides: GuideArticle[] = [
  {
    slug: "combien-coute-site-web-maroc",
    title: "Combien coûte un site web au Maroc en 2026 ? (Vitrine, E-commerce, Sur mesure)",
    seoTitle: "Prix Création Site Web au Maroc en 2026 : Tarifs Réels | Webworks & Co",
    description:
      "Guide complet des tarifs pour créer un site vitrine, e-commerce CMI ou application web sur mesure au Maroc (Casablanca, Rabat). Ce qui justifie les écarts de prix.",
    category: "Développement Web",
    readingTime: "5 min de lecture",
    publishedAt: "2026-11-15",
    updatedAt: "2026-11-15",
    relatedServiceHref: "/developpement-web",
    relatedServiceLabel: "Découvrir nos forfaits Développement Web",
    intro:
      "Au Maroc, vous pouvez recevoir des devis allant de 1 500 MAD à plus de 60 000 MAD pour un « site web ». Pour un dirigeant de PME ou un porteur de projet, il est souvent difficile de savoir ce qui justifie de tels écarts et comment éviter les mauvaises surprises.",
    sections: [
      {
        heading: "1. Les fourchettes de prix réalistes au Maroc",
        paragraphs: [
          "Le budget dépend avant tout de la complexité technique, du niveau de personnalisation et des exigences de sécurité et de référencement Google :",
        ],
        bullets: [
          "Site vitrine professionnel (4 500 à 9 000 MAD) : 4 à 6 pages rapides, design sur mesure ou adapté à votre charte, formulaire de devis, SEO local Casablanca/Maroc et mise en conformité HTTPS.",
          "Site e-commerce avec paiement CMI / Stripe (10 000 à 25 000 MAD) : gestion catalogue, panier, tunnel de commande, passerelle bancaire CMI / Payzone, gestion des livraisons et formation admin.",
          "Plateforme métier ou SaaS sur mesure (à partir de 25 000 MAD) : espace client, rôles utilisateurs, APIs dédiées, tableau de bord et architecture évolutive (Next.js / Node.js / PostgreSQL).",
        ],
      },
      {
        heading: "2. Pourquoi les offres à « 1 500 MAD tout compris » coûtent plus cher à long terme",
        paragraphs: [
          "Un tarif anormalement bas cache presque toujours un template copié-collé non optimisé, aucun travail sur vos textes ou votre référencement Google, et parfois une dépendance totale envers le prestataire qui garde le nom de domaine à son nom.",
          "Avant de signer un devis, vérifiez systématiquement 4 points : qui est propriétaire du nom de domaine et du code source, si le SEO technique de base est inclus, quels sont les coûts annuels d'hébergement, et quelle garantie de maintenance est prévue après la mise en ligne.",
        ],
      },
      {
        heading: "3. Comment optimiser votre budget sans sacrifier la qualité",
        paragraphs: [
          "La meilleure approche consiste à démarrer avec un périmètre clair et rentable : une structure rapide (Next.js), des pages orientées conversion avec prise de contact directe sur WhatsApp et formulaire, puis d'ajouter les fonctionnalités avancées par étapes une fois les premiers retours clients validés.",
        ],
      },
    ],
    keyTakeaway:
      "Un bon site au Maroc n'est pas une dépense esthétique : c'est un outil commercial mesurable qui doit appartenir à 100 % à votre entreprise (domaine + code) et apparaître sur les recherches locales.",
  },
  {
    slug: "integrer-paiement-cmi-maroc",
    title: "Intégrer le paiement en ligne CMI au Maroc : prérequis, coûts et bonnes pratiques",
    seoTitle: "Intégration Paiement CMI au Maroc : Guide Pratique | Webworks & Co",
    description:
      "Comment activer le paiement par carte bancaire marocaine (CMI) sur votre site ou application mobile : dossier bancaire, environnement de test, sécurité et délais.",
    category: "E-commerce & Fintech",
    readingTime: "6 min de lecture",
    publishedAt: "2026-11-15",
    updatedAt: "2026-11-15",
    relatedServiceHref: "/developpement-web",
    relatedServiceLabel: "Voir notre Pack E-commerce CMI & Stripe",
    intro:
      "Accepter les cartes bancaires marocaines (CMI) et internationales sur votre site ou application est devenu indispensable pour vendre en ligne au Maroc. Pourtant, beaucoup de projets bloquent au moment du passage en production faute de préparation administrative et technique.",
    sections: [
      {
        heading: "1. Les prérequis administratifs auprès de votre banque et du CMI",
        paragraphs: [
          "L'intégration technique ne suffit pas : votre entreprise doit disposer d'un contrat VAD (Vente à Distance) auprès du CMI via votre banque marocaine. Avant de lancer les démarches, préparez :",
        ],
        bullets: [
          "Une structure juridique active au Maroc (SARL, SARL AU, SA ou statut habilité selon la banque).",
          "Un site web déjà accessible en pré-production contenant vos Mentions Légales, Conditions Générales de Vente (CGV), politique de remboursement et coordonnées réelles.",
          "Une description claire des produits ou services vendus en Dirhams (MAD).",
        ],
      },
      {
        heading: "2. Les points techniques critiques pour réussir la recette CMI",
        paragraphs: [
          "Le CMI fournit un environnement de test (sandbox) et valide plusieurs scénarios avant d'ouvrir la passerelle en production :",
        ],
        bullets: [
          "Calcul et vérification stricte des signatures cryptographiques (HMAC-SHA512 / hash) côté serveur — jamais côté navigateur.",
          "Gestion fiable du callback serveur-à-serveur (okUrl / failUrl / callbackUrl) pour marquer une commande payée même si l'utilisateur ferme son onglet.",
          "Protection contre les doubles débits et journalisation sécurisée des transactions sans stocker de données de carte.",
        ],
      },
      {
        heading: "3. Combiner CMI (Maroc) et Stripe (International)",
        paragraphs: [
          "Si vous vendez également à l'étranger (Europe, Afrique, Amérique du Nord), nous recommandons une architecture à double passerelle : CMI pour les clients réglant en MAD avec cartes locales, et Stripe pour les paiements en EUR ou USD avec Apple Pay et Google Pay.",
        ],
      },
    ],
    keyTakeaway:
      "Anticipez le dossier VAD avec votre banque dès la première semaine du projet et confiez le callback serveur et la vérification de signature à des ingénieurs pour éviter les failles de validation de paiement.",
  },
  {
    slug: "conformite-loi-09-08-cndp-entreprise-maroc",
    title: "Loi 09-08 et CNDP au Maroc : comment mettre votre site et vos données en conformité",
    seoTitle: "Conformité Loi 09-08 & CNDP au Maroc pour Sites & Apps | Webworks & Co",
    description:
      "Quelles obligations s'appliquent aux entreprises marocaines collectant des données clients via un site web, un CRM ou de l'IA ? Checklist pratique Loi 09-08 et sécurité.",
    category: "Cybersécurité & Conformité",
    readingTime: "5 min de lecture",
    publishedAt: "2026-11-15",
    updatedAt: "2026-11-15",
    relatedServiceHref: "/cybersecurite",
    relatedServiceLabel: "Planifier un Audit Cybersécurité & Conformité",
    intro:
      "Dès qu'un site vitrine, une boutique en ligne ou un logiciel interne collecte des noms, numéros de téléphone, emails ou dossiers clients au Maroc, la Loi 09-08 relative à la protection des personnes physiques à l'égard du traitement des données à caractère personnel s'applique.",
    sections: [
      {
        heading: "1. Ce que la Loi 09-08 exige concrètement sur votre plateforme",
        paragraphs: [
          "Au-delà de l'aspect juridique auprès de la CNDP (déclaration ou demande d'autorisation selon la sensibilité des données), votre site doit respecter des règles visibles et techniques :",
        ],
        bullets: [
          "Information claire de l'utilisateur sous chaque formulaire : finalité de la collecte, identité du responsable de traitement et adresse de contact pour exercer ses droits d'accès et de rectification.",
          "Consentement explicite avant toute utilisation commerciale ou prospection.",
          "Sécurisation technique proportionnée aux risques : chiffrement TLS, contrôle d'accès strict aux bases de données et journalisation.",
        ],
      },
      {
        heading: "2. Le cas particulier des outils d'IA et des CRM externes",
        paragraphs: [
          "De nombreuses entreprises envoient des devis, CV ou données clients vers des APIs d'IA générative grand public sans vérifier où transitent ces données. Pour les données sensibles (santé, finance, RH), il est préférable d'opter pour des flux anonymisés ou des modèles hébergés en environnement contrôlé.",
        ],
      },
      {
        heading: "3. Checklist rapide de sécurisation pour une PME marocaine",
        paragraphs: [
          "Un audit rapide permet souvent de corriger 80 % des risques d'exposition avant incident :",
        ],
        bullets: [
          "Vérifier l'absence de fichiers exposés (.env, sauvegardes SQL, répertoires d'administration ouverts).",
          "Activer la double authentification (2FA) sur tous les comptes d'administration et hébergeurs.",
          "Mettre en place des sauvegardes chiffrées et testées régulièrement.",
        ],
      },
    ],
    keyTakeaway:
      "La conformité Loi 09-08 rassure immédiatement vos prospects B2B et réduit fortement votre exposition aux incidents de fuite de données.",
  },
  {
    slug: "cahier-des-charges-application-mobile-maroc",
    title: "Application mobile au Maroc : budget, délais iOS/Android et erreurs à éviter",
    seoTitle: "Développement Application Mobile au Maroc : Budget & Délais | Webworks & Co",
    description:
      "Comment lancer une application iOS et Android au Maroc sans exploser votre budget : React Native vs natif, validation App Store / Google Play et coûts cachés.",
    category: "Applications Mobiles",
    readingTime: "5 min de lecture",
    publishedAt: "2026-11-15",
    updatedAt: "2026-11-15",
    relatedServiceHref: "/developpement-mobile",
    relatedServiceLabel: "Découvrir nos forfaits Applications Mobiles",
    intro:
      "Lancer une application mobile au Maroc est un levier puissant (livraison, prise de rendez-vous, fidélisation, outil terrain), à condition d'éviter l'erreur classique : vouloir développer dès le jour 1 une version surchargée de fonctionnalités inutilisées.",
    sections: [
      {
        heading: "1. Multiplateforme (React Native / Flutter) vs Natif pur",
        paragraphs: [
          "Pour 90 % des projets d'entreprise et startups au Maroc, le développement cross-platform avec React Native ou Flutter est le choix le plus rationnel : une seule base de code génère l'application iOS et l'application Android, ce qui réduit de 35 % à 45 % le coût initial et simplifie la maintenance.",
        ],
      },
      {
        heading: "2. Les coûts et délais souvent oubliés dans un projet mobile",
        paragraphs: [
          "En plus du développement de l'interface mobile, prévoyez dès le départ :",
        ],
        bullets: [
          "Le backend et le tableau d'administration web pour gérer utilisateurs, commandes et contenus.",
          "Les comptes développeurs officiels : Apple Developer (99 $/an) et Google Play Console (25 $ unique).",
          "La phase de validation Apple App Store (souvent exigeante sur la politique de confidentialité et la suppression de compte utilisateur).",
          "Les tests en conditions réelles au Maroc (connexions 4G instables, écrans Android d'entrée et de milieu de gamme).",
        ],
      },
      {
        heading: "3. Démarrer par un MVP en 4 à 6 semaines",
        paragraphs: [
          "Concentrez la première version sur le parcours central qui apporte de la valeur à vos utilisateurs. Une fois l'application entre les mains de vos premiers clients, leurs retours réels guideront les évolutions prioritaires.",
        ],
      },
    ],
    keyTakeaway:
      "Un MVP ciblé livré en 4 à 6 semaines sur iOS et Android vous permet de tester votre marché rapidement et de maîtriser votre investissement.",
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return guides.find((g) => g.slug === slug);
}
