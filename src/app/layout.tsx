import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Webworks & Consulting | Agence d'Ingénierie, IA & Cybersécurité",
  description:
    "Webworks & Consulting est une agence web et de service informatique d'élite, spécialisée dans la transformation digitale sécurisée, l'intelligence artificielle et le développement sur mesure.",
  metadataBase: new URL("https://www.webworks-co.dev"),
  alternates: {
    canonical: "https://www.webworks-co.dev/",
  },
  openGraph: {
    title: "Webworks & Consulting | Agence d'Ingénierie, IA & Cybersécurité",
    description:
      "Votre agence web et entreprise de service informatique de référence pour concevoir vos applications Web, Mobiles et IA sécurisées.",
    url: "https://www.webworks-co.dev/",
    siteName: "Webworks & Consulting",
    images: [
      {
        url: "https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png",
        secureUrl: "https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png",
        width: 1024,
        height: 1024,
        alt: "Webworks & Consulting - Agence de conseil digital",
        type: "image/png",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Webworks & Consulting | Agence d'Ingénierie, IA & Cybersécurité",
    description:
      "Agence web & de service informatique de pointe spécialisée en Ingénierie Logicielle, IA & Cybersécurité.",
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
        {/* Explicit OG tags for maximum WhatsApp & Instagram compatibility */}
        <meta property="og:image" content="https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png" />
        <meta property="og:image:secure_url" content="https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1024" />
        <meta property="og:image:height" content="1024" />
        <meta property="og:image:alt" content="Webworks & Consulting" />
      </head>
      <body className="antialiased selection:bg-primary/30" suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
