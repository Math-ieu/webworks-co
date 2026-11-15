import BookingClient from "./BookingClient";
import JsonLd, { getBreadcrumbSchema } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Demander un Devis ou Réserver un Appel | Webworks & Consulting",
  description:
    "Planifiez un appel découverte gratuit de 30 minutes avec nos ingénieurs à Casablanca pour cadrer votre site web, application mobile, logiciel IA ou audit sécurité sous 24h.",
  path: "/reservation",
  ogAlt: "Demander un devis gratuit - Webworks & Consulting",
});

export default function Booking() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Accueil", url: "https://www.webworks-co.dev" },
    { name: "Réservation", url: "https://www.webworks-co.dev/reservation" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <BookingClient />
    </>
  );
}
