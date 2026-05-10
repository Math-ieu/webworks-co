import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Webworks & Consulting | Excellence Digitale",
  description: "Expertise de 5 ans dans la transformation digitale. Développement Web, Applications Mobiles, Logiciels Desktop et Maintenance.",
  metadataBase: new URL('https://webworks-co.dev'),
  openGraph: {
    title: "Webworks & Consulting | Votre Partenaire Digital",
    description: "Nous transformons vos idées en solutions numériques performantes : Web, Mobile et Desktop.",
    url: 'https://webworks-co.dev',
    siteName: 'Webworks & Consulting',
    images: [
      {
        url: '/img/favicon_io/favicon-w-white.png',
        width: 1024,
        height: 1024,
        alt: 'Webworks & Consulting - Digital Consulting Agency',
      },
    ],
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Webworks & Consulting | Excellence Digitale",
    description: "Expertise en Développement Web, Mobile et Desktop.",
    images: ['/img/favicon_io/favicon-w-white.png'],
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
    <html lang="fr" className={`${inter.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" crossOrigin="anonymous" referrerPolicy="no-referrer" />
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
