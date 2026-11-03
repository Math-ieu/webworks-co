export type Currency = "MAD" | "EUR" | "USD";

export interface PlanPricing {
  title: string;
  desc: string;
  prices: {
    MAD: string;
    EUR: string;
    USD: string;
  };
  isCustomPrice?: boolean;
  customPriceText?: string;
  features: string[];
  popular?: boolean;
}

export const webPlans: PlanPricing[] = [
  {
    title: "Pack Vitrine",
    desc: "Idéal pour présenter votre entreprise avec une vitrine ultra-performante.",
    prices: {
      MAD: "5 000",
      EUR: "500",
      USD: "550",
    },
    features: [
      "Jusqu'à 5 pages Next.js optimisées",
      "Design Responsive mobile-first",
      "Formulaire de contact sécurisé",
      "SEO Google local & international",
      "Certificat SSL & Hébergement rapide",
    ],
    popular: false,
  },
  {
    title: "Pack E-commerce",
    desc: "Vendez vos produits en ligne au Maroc et à l'international.",
    prices: {
      MAD: "12 000",
      EUR: "1 200",
      USD: "1 300",
    },
    features: [
      "Boutique en ligne complète",
      "Paiement CMI (Maroc) & Stripe (Global)",
      "Gestion des stocks & commandes",
      "Catalogue multi-produits & devises",
      "Formation admin & accompagnement",
    ],
    popular: true,
  },
  {
    title: "SaaS & Sur Mesure",
    desc: "Applications web métiers et plateformes complexes à forte valeur ajoutée.",
    prices: {
      MAD: "Sur Devis",
      EUR: "Sur Devis",
      USD: "Sur Devis",
    },
    isCustomPrice: true,
    customPriceText: "Sur Devis",
    features: [
      "Architecture cloud Next.js & Node.js",
      "APIs REST / GraphQL sécurisées",
      "Authentification & Rôles avancés",
      "Conformité OWASP & DevSecOps",
      "Accompagnement & support dédié",
    ],
    popular: false,
  },
];

export const mobilePlans: PlanPricing[] = [
  {
    title: "Pack MVP Mobile",
    desc: "Validez votre idée d'application rapidement sur le marché.",
    prices: {
      MAD: "10 000",
      EUR: "1 000",
      USD: "1 100",
    },
    features: [
      "Application React Native ou Flutter",
      "Interface utilisateur moderne & fluide",
      "Fonctionnalités clés opérationnelles",
      "Préparation pour validation stores",
      "Support de déploiement 1 mois",
    ],
    popular: false,
  },
  {
    title: "Pack Premium Multi-Stores",
    desc: "Une application complète déployée simultanément sur iOS & Android.",
    prices: {
      MAD: "18 000",
      EUR: "1 800",
      USD: "1 950",
    },
    features: [
      "Déploiement App Store & Google Play",
      "Notifications Push segmentées",
      "Paiement in-app (CMI, Apple Pay, Stripe)",
      "Mode hors-ligne avec synchronisation",
      "Maintenance & correctifs 3 mois",
    ],
    popular: true,
  },
  {
    title: "Solution Entreprise",
    desc: "Écosystème mobile complexe connecté à vos systèmes centraux.",
    prices: {
      MAD: "Sur Devis",
      EUR: "Sur Devis",
      USD: "Sur Devis",
    },
    isCustomPrice: true,
    customPriceText: "Sur Devis",
    features: [
      "Synchronisation Backend temps réel",
      "Authentification biométrique (Face ID)",
      "Chiffrement local des données sensibles",
      "Architecture modulaire scalable",
      "Support & SLA 24/7 dédié",
    ],
    popular: false,
  },
];

export const aiPlans: PlanPricing[] = [
  {
    title: "Pack Standard AI",
    desc: "Intégration d'un modèle d'IA générative ou automatisation de flux métier.",
    prices: {
      MAD: "8 500",
      EUR: "800",
      USD: "900",
    },
    features: [
      "Intégration API LLM (OpenAI, Claude)",
      "Interface web réactive et intuitive",
      "Base de données relationnelle sécurisée",
      "Automatisation de tâches récurrentes",
      "Support de démarrage 2 mois",
    ],
    popular: false,
  },
  {
    title: "Pack Pro Enterprise AI",
    desc: "Application métier IA complète avec base documentaire RAG interne.",
    prices: {
      MAD: "16 000",
      EUR: "1 500",
      USD: "1 650",
    },
    features: [
      "Architecture RAG sur vos documents internes",
      "Agent IA autonome multi-étapes",
      "Base de données vectorielle haute vitesse",
      "Hébergement privé sécurisé (Loi 09-08 / RGPD)",
      "Support & maintenance prioritaire 6 mois",
    ],
    popular: true,
  },
  {
    title: "IA Sur Mesure & Big Data",
    desc: "Pipelines massifs de données et modèles sur mesure entraînés sur vos données.",
    prices: {
      MAD: "Sur Devis",
      EUR: "Sur Devis",
      USD: "Sur Devis",
    },
    isCustomPrice: true,
    customPriceText: "Sur Devis",
    features: [
      "Pipelines Big Data Hadoop & Spark",
      "Déploiement On-Premise 100% confidentiel",
      "Dashboards analytiques et BI interactifs",
      "Algorithmes prédictifs personnalisés",
      "Accompagnement continu par nos ingénieurs",
    ],
    popular: false,
  },
];

export const cyberPlans: PlanPricing[] = [
  {
    title: "Pack Audit Flash",
    desc: "Évaluation rapide et ciblée de la surface d'attaque externe de vos actifs.",
    prices: {
      MAD: "5 000",
      EUR: "500",
      USD: "550",
    },
    features: [
      "Reconnaissance passive & surface d'attaque",
      "Scan de vulnérabilités sur services exposés",
      "Rapport des failles critiques prioritaires",
      "Recommandations de remédiation claires",
      "Support technique par e-mail sous 48h",
    ],
    popular: false,
  },
  {
    title: "Pack Pentest Complet",
    desc: "Test d'intrusion approfondi simulant une véritable cyberattaque.",
    prices: {
      MAD: "12 000",
      EUR: "1 200",
      USD: "1 300",
    },
    features: [
      "Test d'intrusion Web, API & Réseau",
      "Exploitation sécurisée des vulnérabilités",
      "Audit de conformité OWASP Top 10 complet",
      "Rapport d'audit exécutif & technique détaillé",
      "Session de restitution & contre-visite incluse",
    ],
    popular: true,
  },
  {
    title: "Audit Sur Mesure & DevSecOps",
    desc: "Gouvernance de sécurité globale et audit de conformité réglementaire.",
    prices: {
      MAD: "Sur Devis",
      EUR: "Sur Devis",
      USD: "Sur Devis",
    },
    isCustomPrice: true,
    customPriceText: "Sur Devis",
    features: [
      "Audit de conformité DGSSI & Loi 09-08 (CNDP)",
      "Audit d'architecture Cloud & pipelines CI/CD",
      "Revue approfondie du code source (SAST/DAST)",
      "Plan d'alignement ISO 27001",
      "Assistance incident et support dédié 24/7",
    ],
    popular: false,
  },
];
