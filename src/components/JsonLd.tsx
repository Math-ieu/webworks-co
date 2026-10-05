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
    "@type": "ProfessionalService",
    "@id": "https://www.webworks-co.dev/#organization",
    name: "Webworks & Consulting",
    alternateName: ["Webworks & Co", "Webworks"],
    url: "https://www.webworks-co.dev",
    logo: "https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png",
    image: "https://www.webworks-co.dev/img/hero-bg.png",
    description:
      "Webworks & Consulting est une agence web et entreprise de service informatique d'élite basée à Casablanca (Maroc) et opérant à l'international, spécialisée en développement web et mobile, intelligence artificielle et cybersécurité.",
    telephone: "+212669372603",
    email: "contact@webworks-co.dev",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Maarif",
      addressLocality: "Casablanca",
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
      { "@type": "Country", name: "Morocco" },
      { "@type": "Country", name: "France" },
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
    ],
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
      { "@type": "Country", name: "Morocco" },
      { "@type": "Country", name: "France" },
      { "@type": "AdministrativeArea", name: "Worldwide" },
    ],
  };
}
