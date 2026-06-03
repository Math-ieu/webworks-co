import type { Metadata } from "next";
import ContactClient from "./ContactClient";
import { getLocale } from "@/i18n/locale";
import type { Locale } from "@/i18n/config";

const metadataByLocale: Record<Locale, Metadata> = {
  fr: {
    title: "Contactez-nous | Webworks & Consulting",
    description: "Prêt à lancer votre projet ? Contactez notre équipe d'experts pour une consultation gratuite.",
    alternates: {
      canonical: "https://www.webworks-co.dev/fr/contact",
      languages: {
        fr: "https://www.webworks-co.dev/fr/contact",
        en: "https://www.webworks-co.dev/en/contact",
      },
    },
    openGraph: {
      title: "Contactez-nous | Webworks & Consulting",
      description: "Parlons de votre prochain projet digital.",
      url: "https://www.webworks-co.dev/fr/contact",
      siteName: "Webworks & Consulting",
      images: [{ url: "/img/favicon_io/favicon-w-white.png", width: 1024, height: 1024, alt: "Contact - Webworks & Consulting" }],
      locale: "fr_FR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Contactez-nous | Webworks & Consulting",
      description: "Prêt à lancer votre projet ? Contactez notre équipe d'experts pour une consultation gratuite.",
      images: ["/img/favicon_io/favicon-w-white.png"],
    },
  },
  en: {
    title: "Contact Us | Webworks & Consulting",
    description: "Ready to launch your project? Contact our expert team for a free consultation.",
    alternates: {
      canonical: "https://www.webworks-co.dev/en/contact",
      languages: {
        fr: "https://www.webworks-co.dev/fr/contact",
        en: "https://www.webworks-co.dev/en/contact",
      },
    },
    openGraph: {
      title: "Contact Us | Webworks & Consulting",
      description: "Let's talk about your next digital project.",
      url: "https://www.webworks-co.dev/en/contact",
      siteName: "Webworks & Consulting",
      images: [{ url: "/img/favicon_io/favicon-w-white.png", width: 1024, height: 1024, alt: "Contact - Webworks & Consulting" }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Contact Us | Webworks & Consulting",
      description: "Ready to launch your project? Contact our expert team for a free consultation.",
      images: ["/img/favicon_io/favicon-w-white.png"],
    },
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return metadataByLocale[locale];
}

export default async function Contact() {
  const locale = await getLocale();
  return <ContactClient locale={locale} />;
}
