import type { Metadata } from "next";
import BookingClient from "./BookingClient";
import JsonLd, { getBreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Réserver un Projet | Webworks & Consulting",
  description:
    "Réservez une consultation stratégique gratuite en ligne avec nos ingénieurs pour cadrer votre projet web, mobile, IA ou cybersécurité sous 24h.",
  alternates: {
    canonical: "https://www.webworks-co.dev/reservation",
  },
  openGraph: {
    title: "Réserver un Projet | Webworks & Consulting",
    description: "Lancez votre transformation digitale dès aujourd'hui avec nos ingénieurs d'élite.",
    url: "https://www.webworks-co.dev/reservation",
    siteName: "Webworks & Consulting",
    images: [
      {
        url: "https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png",
        width: 1024,
        height: 1024,
        alt: "Réserver un projet - Webworks & Consulting",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Réserver un Projet | Webworks & Consulting",
    description: "Planifiez votre prochaine solution digitale. Consultation gratuite sous 24h.",
    images: ["https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png"],
  },
};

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
