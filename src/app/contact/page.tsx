import type { Metadata } from "next";
import ContactClient from "./ContactClient";
import JsonLd, { getBreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Contactez-nous | Webworks & Consulting",
  description:
    "Contactez Webworks & Consulting à Casablanca (Maroc) ou en ligne pour votre devis gratuit : développement web, mobile, IA ou audit cybersécurité.",
  alternates: {
    canonical: "https://www.webworks-co.dev/contact",
  },
  openGraph: {
    title: "Contactez-nous | Webworks & Consulting",
    description: "Discutez de votre projet digital avec notre agence web et service informatique d'élite à Casablanca et à l'international.",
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
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contactez-nous | Webworks & Consulting",
    description: "Contactez notre agence web et service informatique d'élite pour une consultation gratuite.",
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
