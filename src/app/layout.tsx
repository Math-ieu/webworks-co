import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getLocale } from "@/i18n/locale";
import type { Locale } from "@/i18n/config";

interface LocalizedMeta {
  title: string;
  description: string;
  openGraph: {
    title: string;
    description: string;
    locale: string;
  };
  twitter: {
    card: "summary" | "summary_large_image";
    title: string;
    description: string;
  };
}

const metadataByLocale: Record<Locale, LocalizedMeta> = {
  fr: {
    title: "Webworks & Consulting | Agence d'Ingénierie, IA & Cybersécurité",
    description:
      "Webworks & Consulting est une agence web et de service informatique d'élite, spécialisée dans la transformation digitale sécurisée, l'intelligence artificielle et le développement sur mesure.",
    openGraph: {
      title: "Webworks & Consulting | Agence d'Ingénierie, IA & Cybersécurité",
      description: "Votre agence web et entreprise de service informatique de référence pour concevoir vos applications Web, Mobiles et IA sécurisées.",
      locale: "fr_FR",
    },
    twitter: {
      card: "summary",
      title: "Webworks & Consulting | Agence d'Ingénierie, IA & Cybersécurité",
      description: "Agence web & de service informatique de pointe spécialisée en Ingénierie Logicielle, IA & Cybersécurité.",
    },
  },
  en: {
    title: "Webworks & Consulting | Engineering, AI & Cybersecurity Agency",
    description:
      "Webworks & Consulting is an elite web agency and IT services provider, specializing in secure digital transformation, AI integration, and custom software engineering.",
    openGraph: {
      title: "Webworks & Consulting | Engineering, AI & Cybersecurity Agency",
      description: "Your premier web agency and IT services provider for building secure, cutting-edge web, mobile, and AI applications.",
      locale: "en_US",
    },
    twitter: {
      card: "summary",
      title: "Webworks & Consulting | Engineering, AI & Cybersecurity Agency",
      description: "Elite web agency & IT services provider specializing in Software Engineering, AI & Cybersecurity.",
    },
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const meta = metadataByLocale[locale];

  return {
    title: meta.title,
    description: meta.description,
    metadataBase: new URL("https://www.webworks-co.dev"),
    alternates: {
      canonical: `https://www.webworks-co.dev/${locale}`,
      languages: {
        fr: "https://www.webworks-co.dev/fr",
        en: "https://www.webworks-co.dev/en",
      },
    },
    openGraph: {
      title: meta.openGraph?.title,
      description: meta.openGraph?.description,
      url: `https://www.webworks-co.dev/${locale}`,
      siteName: "Webworks & Consulting",
      images: [
        {
          url: "https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png",
          secureUrl: "https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png",
          width: 1024,
          height: 1024,
          alt: "Webworks & Consulting - Digital Consulting Agency",
          type: "image/png",
        },
      ],
      locale: meta.openGraph?.locale,
      type: "website",
    },
    twitter: {
      card: meta.twitter?.card,
      title: meta.twitter?.title,
      description: meta.twitter?.description,
      images: ["https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png"],
    },
    icons: {
      icon: "/img/favicon_io/favicon-w-white.png",
      apple: "/img/favicon_io/favicon-w-white.png",
    },
    verification: {
      google: "GWyKKDN5n6oihS72nGsVXU_uobt4ekkv4UwIf-Av4tw",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();

  return (
    <html lang={locale} className="" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" crossOrigin="anonymous" referrerPolicy="no-referrer" />
        {/* Explicit OG tags for maximum WhatsApp & Instagram compatibility */}
        <meta property="og:image" content="https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png" />
        <meta property="og:image:secure_url" content="https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1024" />
        <meta property="og:image:height" content="1024" />
        <meta property="og:image:alt" content="Webworks & Consulting" />
      </head>
      <body className="antialiased selection:bg-primary/30" suppressHydrationWarning>
        <Navbar locale={locale} />
        <main>{children}</main>
        <Footer locale={locale} />
        <Analytics />
      </body>
    </html>
  );
}

