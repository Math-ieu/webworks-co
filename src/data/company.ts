export const COMPANY = {
  name: "Webworks & Consulting",
  shortName: "Webworks & Co",
  domain: "https://www.webworks-co.dev",
  email: "contact@webworks-co.dev",
  phone: "+212669372603",
  phoneDisplay: "+212 6 69 37 26 03",
  whatsappUrl:
    "https://wa.me/212669372603?text=Bonjour%20Webworks%2C%20je%20souhaite%20discuter%20d%27un%20projet",
  address: {
    district: "Maarif",
    city: "Casablanca",
    region: "Grand Casablanca-Settat",
    postalCode: "20100",
    country: "Maroc",
    countryCode: "MA",
  },
  hours: "Lun - Sam : 08h30 - 19h00",
  legal: {
    // Renseignez ici vos identifiants légaux marocains dès immatriculation/publication
    legalForm: "Cabinet & Agence d'Ingénierie Digitale",
    ice: "",
    rc: "",
    ifNumber: "",
  },
} as const;

export const KEY_COMMITMENTS = [
  {
    value: "3",
    label: "Ingénieurs Diplômés d'État",
    detail: "Formation INSA & HESTIM Casablanca, certifications Cisco, Meta & IBM vérifiables.",
    tag: "ÉQUIPE CERTIFIÉE",
    icon: "users-gear",
  },
  {
    value: "24h",
    label: "Cadrage & Devis Détaillé",
    detail: "Premier échange gratuit pour chiffrer précisément délais, architecture et budget.",
    tag: "RÉACTIVITÉ",
    icon: "clock",
  },
  {
    value: "100%",
    label: "Code & Propriété Client",
    detail: "Dépôt Git, nom de domaine, accès serveurs et code source livrés intégralement à votre nom.",
    tag: "TRANSPARENCE",
    icon: "code-branch",
  },
] as const;

export const WORK_METHOD_STEPS = [
  {
    step: "01",
    title: "Échange & Cadrage Gratuit",
    desc: "Appel de 30 minutes (en visio ou à Casablanca) pour comprendre vos objectifs commerciaux, vos contraintes et valider la faisabilité.",
  },
  {
    step: "02",
    title: "Devis Fixe & Planning Clair",
    desc: "Vous recevez sous 24h à 48h une proposition chiffrée en MAD/EUR, un découpage par jalons et un calendrier de livraison précis.",
  },
  {
    step: "03",
    title: "Développement & Démos Hebdomadaires",
    desc: "Vous suivez l'avancement chaque semaine sur un environnement de test privé et validez chaque fonctionnalité avant la suivante.",
  },
  {
    step: "04",
    title: "Mise en Ligne, Formation & Garantie",
    desc: "Déploiement sécurisé, formation de votre équipe à l'administration, transfert complet des accès et garantie correctifs incluse.",
  },
] as const;

export const TRUST_GUARANTEES = [
  "Contrat de prestation clair avec échelonnement par jalons validés",
  "Propriété totale du code source, du nom de domaine et des données",
  "Intégration native des paiements marocains (CMI, Payzone) et internationaux (Stripe)",
  "Respect de la Loi 09-08 (CNDP) et bonnes pratiques de sécurité OWASP dès la conception",
] as const;
