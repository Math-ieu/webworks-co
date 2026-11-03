export interface FaqItem {
  question: string;
  answer: string;
}

export const defaultFaqs: FaqItem[] = [
  {
    question: "Webworks & Co intervient-elle au Maroc et à l'international ?",
    answer:
      "Oui. Basée à Casablanca (Maarif), Webworks & Co accompagne à la fois les entreprises, PME et startups partout au Maroc (Casablanca, Rabat, Tanger, Marrakech, etc.) et des clients internationaux (France, États-Unis, Canada, Europe). Nous assurons des ateliers en présentiel au Maroc et une collaboration agile à distance avec synchronisation horaire pour nos partenaires à l'international.",
  },
  {
    question: "Quels services informatiques propose votre agence à Casablanca ?",
    answer:
      "Notre équipe d'ingénieurs diplômés d'État est spécialisée dans 4 pôles majeurs : le Développement Web d'élite (Next.js, React, Node.js, plateformes SaaS et e-commerce), les Applications Mobiles (iOS & Android avec React Native et Flutter), l'Intelligence Artificielle & Logiciels Métiers (LLM, RAG, Big Data) et l'Audit & Cybersécurité (tests d'intrusion pentest, sécurisation de code et durcissement cloud).",
  },
  {
    question: "Comment sont établis les devis et la facturation (Dirhams / Devises) ?",
    answer:
      "Nos modalités sont transparentes et adaptées : facturation en Dirhams marocains (MAD) avec convention de services conforme au droit marocain pour les entreprises locales, et facturation multi-devises en Euros (EUR) ou Dollars américains (USD) avec contrats de prestation internationaux et règlements sécurisés (virements bancaires, Stripe) pour nos clients mondiaux.",
  },
  {
    question: "Vos audits de cybersécurité respectent-ils les réglementations marocaines et mondiales ?",
    answer:
      "Absolument. Nos ingénieurs certifiés (Cisco CyberOps Associate, ISC2, Google Cybersecurity) appliquent les standards internationaux de référence (OWASP Top 10, ISO 27001, tests d'intrusion méthodiques) tout en intégrant les exigences réglementaires marocaines relatives à la protection des données personnelles (Loi 09-08 / CNDP) et les référentiels de la DGSSI.",
  },
  {
    question: "Quels sont vos délais pour concevoir un site web ou une application mobile ?",
    answer:
      "Les délais de livraison varient de 2 à 4 semaines pour un site vitrine ou une plateforme web réactive, et de 4 à 10 semaines pour une application mobile cross-platform ou un logiciel métier sur mesure intégrant de l'IA. Un cadrage technique préliminaire vous est offert avec proposition d'architecture sous 24h ouvrées.",
  },
];

export const webFaqs: FaqItem[] = [
  {
    question: "Quelles technologies utilisez-vous pour concevoir des sites web performants ?",
    answer:
      "Nous développons principalement avec Next.js 16, React 19, TypeScript et Tailwind CSS, adossés à des architectures Node.js et du cloud serverless. Cette stack garantit des scores Core Web Vitals supérieurs à 95%, un temps de chargement instantané et un référencement SEO optimal sur Google au Maroc et à l'international.",
  },
  {
    question: "Pouvez-vous intégrer les passerelles de paiement marocaines (CMI) et internationales ?",
    answer:
      "Oui. Nous intégrons les passerelles de paiement locales sécurisées via le CMI (Centre Monétique Interbancaire) et Payzone pour vos clients au Maroc en Dirhams (MAD), ainsi que Stripe, PayPal et Apple Pay pour vos transactions internationales multidevises (EUR, USD).",
  },
  {
    question: "Mon site web sera-t-il optimisé pour le référencement Google au Maroc et à l'étranger ?",
    answer:
      "Absolument. Chaque site est conçu selon les standards officiels de Google : balisage sémantique HTML5, métadonnées OpenGraph et Twitter, balises multirégionales hreflang (fr-MA, fr-FR, x-default) et données structurées Schema.org complètes pour générer des résultats enrichis (Rich Snippets).",
  },
  {
    question: "Comment se déroule la refonte d'un site web existant sans perdre notre référencement ?",
    answer:
      "Nous réalisons au préalable un audit SEO rigoureux pour cartographier vos URL et leur autorité de domaine. Lors du déploiement, nous mettons en place un plan de redirection 301 sans faille afin de transférer 100% de votre trafic et de vos positions sur Google sans aucune interruption de service.",
  },
  {
    question: "Proposez-vous un accompagnement et une maintenance après la mise en ligne ?",
    answer:
      "Oui. Nous proposons des forfaits de maintenance préventive, corrective et évolutive incluant la surveillance 24/7 de la disponibilité, les sauvegardes automatisées quotidiennes, les mises à jour de sécurité et un support technique réactif disponible 6 jours sur 7.",
  },
];

export const mobileFaqs: FaqItem[] = [
  {
    question: "Développez-vous des applications pour iOS (iPhone) et Android simultanément ?",
    answer:
      "Oui. En utilisant des frameworks de pointe comme React Native et Flutter, nous développons une base de code unique de haute qualité qui se compile en applications natives pour iOS et Android. Cela vous permet de diviser par deux vos coûts et délais de mise sur le marché tout en garantissant des performances équivalentes au natif.",
  },
  {
    question: "Gérez-vous la publication sur l'App Store d'Apple et le Google Play Store ?",
    answer:
      "Tout à fait. Notre équipe prend en charge l'intégralité du processus de publication : création et configuration des comptes développeurs, signature sécurisée des builds de production, rédaction des fiches de présentation optimisées ASO et gestion des validations auprès des équipes de révision d'Apple et de Google.",
  },
  {
    question: "L'application mobile peut-elle fonctionner sans connexion internet (mode hors-ligne) ?",
    answer:
      "Oui. Nous implémentons des architectures offline-first avec bases de données locales sécurisées (SQLite, WatermelonDB). Les utilisateurs peuvent consulter leurs données et effectuer des opérations hors-ligne ; les informations sont automatiquement synchronisées avec le serveur dès qu'une connexion (4G/5G/Wi-Fi) est rétablie.",
  },
  {
    question: "Comment intégrez-vous les paiements dans une application mobile au Maroc et à l'international ?",
    answer:
      "Nous configurons les achats in-app officiels (Apple In-App Purchase et Google Play Billing), les passerelles bancaires marocaines (intégration WebView sécurisée CMI) et les solutions de paiement mobiles modernes (Apple Pay, Google Pay, Stripe SDK).",
  },
  {
    question: "Quels sont les délais moyens pour développer une application mobile ?",
    answer:
      "Comptez entre 4 et 6 semaines pour un MVP (produit minimum viable) ou une application ciblée, et entre 8 et 12 semaines pour une application métier complète avec backend temps réel, authentification biométrique et intégrations d'APIs complexes.",
  },
];

export const aiFaqs: FaqItem[] = [
  {
    question: "Quels types de modèles et technologies d'IA intégrez-vous dans vos logiciels ?",
    answer:
      "Nous intégrons les modèles de langage les plus avancés (OpenAI GPT-4o, Anthropic Claude 3.5, Llama 3 open-source), des architectures RAG (Retrieval-Augmented Generation) connectées à vos bases documentaires internes, des agents d'automatisation autonomes et des pipelines prédictifs de Machine Learning en Python.",
  },
  {
    question: "Nos données d'entreprise restent-elles strictement confidentielles et souveraines ?",
    answer:
      "Oui. La sécurité et la confidentialité sont au cœur de notre méthode : nous pouvons déployer des modèles d'IA open-source directement sur vos propres serveurs privés (On-Premise) ou en Cloud privé souverain. Vos données d'affaires ne sont jamais partagées ni utilisées pour entraîner des modèles publics, en totale conformité avec la Loi 09-08 (CNDP au Maroc) et le RGPD.",
  },
  {
    question: "Pouvez-vous concevoir un logiciel métier sur mesure remplaçant nos fichiers Excel ?",
    answer:
      "Absolument. Nous concevons des portails web métiers, ERP et CRM sur mesure adaptés à vos flux réels. Nous centralisons vos données, automatisons vos calculs et générons des tableaux de bord interactifs (Power BI / graphiques temps réel) accessibles avec gestion fine des droits d'accès.",
  },
  {
    question: "Comment un agent IA autonome peut-il concrètement automatiser nos opérations ?",
    answer:
      "Un agent IA peut automatiquement lire et classifier vos emails entrants, extraire les données clés de devis ou factures PDF, vérifier des cohérences dans vos bases de données, générer des réponses personnalisées et déclencher des actions métiers (validation, notification WhatsApp/Slack) sans intervention humaine.",
  },
  {
    question: "Comment mesurer le retour sur investissement (ROI) d'un projet d'IA ou logiciel métier ?",
    answer:
      "Dès la phase de cadrage technique gratuite, nous identifions les tâches manuelles chronophages. En moyenne, nos automatisations et outils d'aide à la décision réduisent le temps consacré aux tâches administratives de 60% à 80% dès les premières semaines d'exploitation.",
  },
];

export const cyberFaqs: FaqItem[] = [
  {
    question: "Quelle est la différence entre un scan de vulnérabilités et un test d'intrusion (pentest) ?",
    answer:
      "Un scan automatisé ne détecte que les vulnérabilités superficielles connues. Un test d'intrusion (pentest) est mené manuellement par nos ingénieurs certifiés : nous simulons une véritable cyberattaque pour exploiter les failles de logique métier, contourner vos contrôles d'accès et évaluer l'impact réel d'une intrusion avant qu'un pirate ne le fasse.",
  },
  {
    question: "Vos audits cybersécurité respectent-ils les directives DGSSI et CNDP au Maroc ?",
    answer:
      "Oui. Nos méthodologies intègrent strictement les exigences de la Directive Nationale de la Sécurité des Systèmes d'Information (DGSSI) et les dispositions de la Loi 09-08 relatives à la protection des données personnelles (CNDP), combinées aux référentiels mondiaux OWASP Top 10, ISO 27001 et NIST.",
  },
  {
    question: "Que contient le livrable d'audit de cybersécurité que vous nous remettez ?",
    answer:
      "Vous recevez deux livrables complets : une synthèse exécutive pour la direction générale avec score de risque global et cartographie des menaces, ainsi qu'un rapport technique exhaustif destiné aux développeurs avec description détaillée des vulnérabilités (scores CVSS), preuves de concept (PoC) et code correctif prêt à être appliqué.",
  },
  {
    question: "Comment garantissez-vous la sécurité et la confidentialité de nos systèmes lors du test ?",
    answer:
      "Avant toute intervention, nous signons un accord de confidentialité strict (NDA) et une convention d'audit définissant le périmètre exact (Scope) et les fenêtres horaires autorisées. Nos tests sont calibrés pour tester la robustesse de vos défenses sans perturber la continuité de vos services de production.",
  },
  {
    question: "Combien de temps dure une mission d'audit de sécurité ou de test d'intrusion ?",
    answer:
      "Un Audit Flash sur une application web ou API ciblée dure entre 3 et 5 jours ouvrés. Un test d'intrusion complet d'infrastructure réseau et cloud s'étale généralement sur 1 à 2 semaines, incluant une séance de restitution interactive et une contre-visite de validation des correctifs.",
  },
];
