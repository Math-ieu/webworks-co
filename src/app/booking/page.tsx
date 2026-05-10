import type { Metadata } from "next";
import BookingClient from "./BookingClient";

export const metadata: Metadata = {
  title: "Réserver un Projet | Webworks & Consulting",
  description: "Planifiez votre prochaine solution digitale avec nos experts. Consultation gratuite en moins de 24h.",
  openGraph: {
    title: "Réserver un Projet | Webworks & Consulting",
    description: "Lancez votre transformation digitale dès aujourd'hui.",
    url: 'https://webworks-co.dev/booking',
    siteName: 'Webworks & Consulting',
    images: [{ url: '/img/og-image.png', width: 1200, height: 630, alt: 'Réserver un projet - Webworks & Consulting' }],
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Réserver un Projet | Webworks & Consulting",
    description: "Planifiez votre prochaine solution digitale. Consultation gratuite en moins de 24h.",
    images: ['/img/og-image.png'],
  },
};

export default function Booking() {
  return <BookingClient />;
}
