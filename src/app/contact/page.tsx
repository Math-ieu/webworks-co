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
    images: [{ url: '/img/favicon_io/favicon-w-white.png', width: 1024, height: 1024, alt: 'Contact - Webworks & Consulting' }],
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Contactez-nous | Webworks & Consulting",
    description: "Prêt à lancer votre projet ? Contactez notre équipe d'experts pour une consultation gratuite.",
    images: ['/img/favicon_io/favicon-w-white.png'],
  },
};

export default function Contact() {
  return <ContactClient />;
}
