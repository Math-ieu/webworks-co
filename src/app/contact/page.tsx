import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contactez-nous | Webworks & Consulting",
  description: "Prêt à lancer votre projet ? Contactez notre équipe d'experts pour une consultation gratuite.",
  openGraph: {
    title: "Contactez-nous | Webworks & Consulting",
    description: "Parlons de votre prochain projet digital.",
    url: 'https://webworks-co.dev/contact',
    siteName: 'Webworks & Consulting',
    images: [{ url: '/img/og-image.png', width: 1200, height: 630, alt: 'Contact - Webworks & Consulting' }],
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Contactez-nous | Webworks & Consulting",
    description: "Prêt à lancer votre projet ? Contactez notre équipe d'experts pour une consultation gratuite.",
    images: ['/img/og-image.png'],
  },
};

export default function Contact() {
  return <ContactClient />;
}
