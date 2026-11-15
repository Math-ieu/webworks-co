import ContactClient from "./ContactClient";
import JsonLd, { getBreadcrumbSchema } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact & Devis Gratuit à Casablanca | Webworks & Consulting",
  description:
    "Contactez notre équipe d'ingénieurs à Casablanca (Maarif) ou en ligne pour un devis gratuit sous 24h : création de site web, application mobile, IA et cybersécurité.",
  path: "/contact",
  ogAlt: "Contact - Webworks & Consulting Casablanca",
});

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
