import type { Metadata } from "next";
import ContactClient from "./ContactClient";
import { getLocale } from "@/i18n/locale";
import type { Locale } from "@/i18n/config";

const metadataByLocale: Record<Locale, Metadata> = {
  fr: {
    title: "Contactez-nous | Webworks & Consulting",
    description: "Prêt à lancer votre projet ? Contactez notre agence web et entreprise de service informatique d'élite pour obtenir un devis gratuit et personnalisé.",
    alternates: {
      canonical: "https://www.webworks-co.dev/fr/contact",
      languages: {
        fr: "https://www.webworks-co.dev/fr/contact",
        en: "https://www.webworks-co.dev/en/contact",
      },
    },
    openGraph: {
      title: "Contactez-nous | Webworks & Consulting",
      description: "Discutez de votre projet digital avec notre agence web et service informatique d'élite.",
      url: "https://www.webworks-co.dev/fr/contact",
      siteName: "Webworks & Consulting",
      images: [{ url: "/img/favicon_io/favicon-w-white.png", width: 1024, height: 1024, alt: "Contact - Webworks & Consulting" }],
      locale: "fr_FR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Contactez-nous | Webworks & Consulting",
      description: "Contactez notre agence web et service informatique d'élite pour une consultation gratuite.",
      images: ["/img/favicon_io/favicon-w-white.png"],
    },
  },
  en: {
    title: "Contact Us | Webworks & Consulting",
    description: "Ready to launch your project? Contact our web agency and IT services company for a free consultation and quote.",
    alternates: {
      canonical: "https://www.webworks-co.dev/en/contact",
      languages: {
        fr: "https://www.webworks-co.dev/fr/contact",
        en: "https://www.webworks-co.dev/en/contact",
      },
    },
    openGraph: {
      title: "Contact Us | Webworks & Consulting",
      description: "Discuss your digital project with our elite web agency and IT services team.",
      url: "https://www.webworks-co.dev/en/contact",
      siteName: "Webworks & Consulting",
      images: [{ url: "/img/favicon_io/favicon-w-white.png", width: 1024, height: 1024, alt: "Contact - Webworks & Consulting" }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Contact Us | Webworks & Consulting",
      description: "Contact our elite web agency and IT services team for a free digital consultation.",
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
