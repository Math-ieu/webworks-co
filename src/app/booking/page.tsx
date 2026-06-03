import type { Metadata } from "next";
import BookingClient from "./BookingClient";
import { getLocale } from "@/i18n/locale";
import type { Locale } from "@/i18n/config";

const metadataByLocale: Record<Locale, Metadata> = {
  fr: {
    title: "Réserver un Projet | Webworks & Consulting",
    description: "Planifiez votre prochaine solution digitale avec nos experts. Consultation gratuite en moins de 24h.",
    alternates: {
      canonical: "https://www.webworks-co.dev/fr/booking",
      languages: {
        fr: "https://www.webworks-co.dev/fr/booking",
        en: "https://www.webworks-co.dev/en/booking",
      },
    },
    openGraph: {
      title: "Réserver un Projet | Webworks & Consulting",
      description: "Lancez votre transformation digitale dès aujourd'hui.",
      url: "https://www.webworks-co.dev/fr/booking",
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
  },
  en: {
    title: "Book a Project | Webworks & Consulting",
    description: "Plan your next digital solution with our experts. Free consultation within 24 hours.",
    alternates: {
      canonical: "https://www.webworks-co.dev/en/booking",
      languages: {
        fr: "https://www.webworks-co.dev/fr/booking",
        en: "https://www.webworks-co.dev/en/booking",
      },
    },
    openGraph: {
      title: "Book a Project | Webworks & Consulting",
      description: "Start your digital transformation today.",
      url: "https://www.webworks-co.dev/en/booking",
      siteName: "Webworks & Consulting",
      images: [{ url: "/img/favicon_io/favicon-w-white.png", width: 1024, height: 1024, alt: "Book a project - Webworks & Consulting" }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Book a Project | Webworks & Consulting",
      description: "Plan your next digital solution. Free consultation within 24 hours.",
      images: ["/img/favicon_io/favicon-w-white.png"],
    },
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return metadataByLocale[locale];
}

export default async function Booking() {
  const locale = await getLocale();
  return <BookingClient locale={locale} />;
}
