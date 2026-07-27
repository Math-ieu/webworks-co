import type { Metadata } from "next";
import BookingClient from "./BookingClient";

export const metadata: Metadata = {
  title: "Réserver un Projet | Webworks & Consulting",
  description: "Planifiez votre prochaine solution digitale avec nos experts. Consultation gratuite en moins de 24h.",
  alternates: {
    canonical: "https://www.webworks-co.dev/reservation",
  },
  openGraph: {
    title: "Réserver un Projet | Webworks & Consulting",
    description: "Lancez votre transformation digitale dès aujourd'hui.",
    url: "https://www.webworks-co.dev/reservation",
    siteName: "Webworks & Consulting",
    images: [{ url: "/img/favicon_io/favicon-w-white.png", width: 1024, height: 1024, alt: "Réserver un projet - Webworks & Consulting" }],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Réserver un Projet | Webworks & Consulting",
    description: "Planifiez votre prochaine solution digitale. Consultation gratuite en moins de 24h.",
    images: ["/img/favicon_io/favicon-w-white.png"],
  },
};

export default function Booking() {
  return <BookingClient />;
}
