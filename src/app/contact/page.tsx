import type { Metadata } from "next";
import ContactClient from "./ContactClient";
import JsonLd, { getBreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Contact & Devis Gratuit | Agence Webworks & Co Casablanca",
  description:
    "Contactez l'agence Webworks à Casablanca (Maarif) ou en ligne pour un devis gratuit sous 24h : développement web, mobile, IA et audit cybersécurité au Maroc et à l'international.",
  alternates: {
    canonical: "https://www.webworks-co.dev/contact",
    languages: {
      "fr-MA": "https://www.webworks-co.dev/contact",
      "fr-FR": "https://www.webworks-co.dev/contact",
      "x-default": "https://www.webworks-co.dev/contact",
    },
  },
  openGraph: {
    title: "Contact & Devis Gratuit | Webworks & Co Casablanca",
    description: "Discutez de votre projet digital avec notre équipe d'ingénieurs à Casablanca (Maroc) et à l'international.",
    url: "https://www.webworks-co.dev/contact",
    siteName: "Webworks & Consulting",
    images: [
      {
        url: "https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png",
        width: 1024,
        height: 1024,
        alt: "Contact - Webworks & Consulting",
      },
    ],
    locale: "fr_MA",
    alternateLocale: ["fr_FR", "en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact & Devis Gratuit | Webworks & Co Casablanca",
    description: "Contactez notre agence d'ingénierie logicielle pour une consultation gratuite sous 24h.",
    images: ["https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png"],
  },
};

export default function Contact() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Accueil", url: "https://www.webworks-co.dev" },
    { name: "Contact", url: "https://www.webworks-co.dev/contact" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <ContactClient />
    </>
  );
}
