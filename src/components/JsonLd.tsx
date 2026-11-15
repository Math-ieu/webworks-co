import React from "react";

interface JsonLdProps {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
}

export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": "https://www.webworks-co.dev/#organization",
    name: "Webworks & Consulting",
    alternateName: ["Webworks & Co", "Webworks", "Webworks Casablanca"],
    url: "https://www.webworks-co.dev",
    logo: "https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png",
    image: "https://www.webworks-co.dev/img/og-image.png",
    description:
      "Webworks & Consulting est une agence web et d'ingénierie logicielle basée à Casablanca (Maroc), spécialisée en création de sites web Next.js, e-commerce CMI, applications mobiles React Native, intégration IA et cybersécurité.",
    telephone: "+212669372603",
    email: "contact@webworks-co.dev",
    priceRange: "$$",
    currenciesAccepted: "MAD, EUR, USD",
    paymentAccepted: "Virement bancaire, Carte bancaire, CMI, Stripe, Virement international",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Maarif",
      addressLocality: "Casablanca",
      addressRegion: "Grand Casablanca-Settat",
      postalCode: "20100",
      addressCountry: "MA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 33.589882,
      longitude: -7.632976,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "08:30",
        closes: "19:00",
      },
    ],
    areaServed: [
      { "@type": "City", name: "Casablanca" },
      { "@type": "City", name: "Rabat" },
      { "@type": "City", name: "Marrakech" },
      { "@type": "City", name: "Tanger" },
      { "@type": "City", name: "Fès" },
      { "@type": "City", name: "Agadir" },
      { "@type": "Country", name: "Morocco" },
      { "@type": "Country", name: "France" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "Canada" },
      { "@type": "AdministrativeArea", name: "Worldwide" },
    ],
    knowsAbout: [
      "Développement Web",
      "Next.js",
      "React",
      "Applications Mobiles",
      "React Native",
      "Flutter",
      "Intelligence Artificielle",
      "LLM & RAG",
      "Big Data",
      "Cybersécurité",
      "Pentesting",
      "Audits OWASP",
      "Conformité CNDP & DGSSI Maroc",
      "ISO 27001",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Catalogue des Prestations Webworks",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Développement Web & Plateformes SaaS au Maroc et à l'International",
            description: "Conception sur mesure d'applications web Next.js, sites vitrines d'entreprise et plateformes e-commerce avec passerelles CMI et Stripe.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Développement d'Applications Mobiles iOS & Android",
            description: "Création d'applications mobiles fluides et ergonomiques en React Native et Flutter, déployées sur App Store et Google Play.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Intelligence Artificielle & Logiciels Métiers",
            description: "Intégration d'agents intelligents, pipelines LLM/RAG, traitement Big Data et automatisation de processus opérationnels.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Audit & Cybersécurité (OWASP, Pentest, DGSSI)",
            description: "Tests d'intrusion, revue de code sécurisée et conformité réglementaire (Loi 09-08, DGSSI, ISO 27001).",
          },
        },
      ],
    },
    sameAs: [
      "https://www.linkedin.com/in/mathieu-akakpo-djakpata",
      "https://www.linkedin.com/in/sewah-akouete-jacob-wilson/",
      "https://www.linkedin.com/in/j-komivi-agbeviade/",
      "https://github.com/Math-ieu",
      "https://github.com/Joach27",
      "https://github.com/derbyneon",
    ],
  };
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://www.webworks-co.dev/#website",
    url: "https://www.webworks-co.dev",
    name: "Webworks & Consulting",
    description:
      "Agence web et d'ingénierie informatique de pointe à Casablanca (Maroc) et à l'international.",
    inLanguage: "fr",
    publisher: {
      "@id": "https://www.webworks-co.dev/#organization",
    },
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function getServiceSchema({
  name,
  description,
  url,
}: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    provider: {
      "@id": "https://www.webworks-co.dev/#organization",
    },
    areaServed: [
      { "@type": "City", name: "Casablanca" },
      { "@type": "City", name: "Rabat" },
      { "@type": "City", name: "Tanger" },
      { "@type": "City", name: "Marrakech" },
      { "@type": "Country", name: "Morocco" },
      { "@type": "Country", name: "France" },
      { "@type": "Country", name: "United States" },
      { "@type": "AdministrativeArea", name: "Worldwide" },
    ],
  };
}

export function getFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getArticleSchema({
  headline,
  description,
  url,
  datePublished,
  dateModified,
}: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url,
    image: "https://www.webworks-co.dev/img/og-image.png",
    datePublished,
    dateModified,
    inLanguage: "fr",
    author: {
      "@id": "https://www.webworks-co.dev/#organization",
    },
    publisher: {
      "@id": "https://www.webworks-co.dev/#organization",
    },
  };
}
