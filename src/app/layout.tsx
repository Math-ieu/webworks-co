import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import JsonLd, { getOrganizationSchema, getWebSiteSchema } from "@/components/JsonLd";

import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Webworks & Consulting | Agence Web, Applications, IA & Cybersécurité à Casablanca",
  description:
    "Agence web et d'ingénierie logicielle à Casablanca (Maroc) : création de sites Next.js, e-commerce CMI, applications mobiles, automatisation IA et audits cybersécurité. Devis gratuit sous 24h.",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "geo.region": "MA-CAS",
    "geo.placename": "Casablanca, Maroc",
    "geo.position": "33.589882;-7.632976",
    ICBM: "33.589882, -7.632976",
  },
  openGraph: {
    title: "Webworks & Consulting | Agence Web, Logiciels & Cybersécurité au Maroc",
    description:
      "Création de sites web professionnels, boutiques e-commerce CMI, applications mobiles et audits de sécurité par des ingénieurs diplômés à Casablanca.",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        secureUrl: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Webworks & Consulting - Agence Web & Ingénierie Digitale au Maroc",
        type: "image/png",
      },
    ],
    locale: "fr_MA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Webworks & Consulting | Agence Web, Logiciels & Cybersécurité au Maroc",
    description:
      "Sites web performants, e-commerce CMI, applications mobiles, IA métier et cybersécurité à Casablanca et à l'international.",
    images: [DEFAULT_OG_IMAGE],
  },
  icons: {
    icon: "/img/favicon_io/favicon-w-white.png",
    apple: "/img/favicon_io/favicon-w-white.png",
  },
  verification: {
    google: "GWyKKDN5n6oihS72nGsVXU_uobt4ekkv4UwIf-Av4tw",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" crossOrigin="anonymous" referrerPolicy="no-referrer" />
        <JsonLd data={getOrganizationSchema()} />
        <JsonLd data={getWebSiteSchema()} />
      </head>
      <body className="antialiased selection:bg-primary/30" suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloatingButton />
        <Analytics />
      </body>
    </html>
  );
}
