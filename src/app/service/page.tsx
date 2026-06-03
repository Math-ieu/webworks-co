import type { Metadata } from "next";
import Link from "next/link";
import { getLocale } from "@/i18n/locale";
import type { Locale } from "@/i18n/config";

const metadataByLocale: Record<Locale, Metadata> = {
  fr: {
    title: "Nos Services | Webworks & Consulting",
    description: "Découvrez nos prestations de service informatique et agence web : développement web & mobile, IA générative, logiciels métiers et cybersécurité.",
    alternates: {
      canonical: "https://www.webworks-co.dev/fr/service",
      languages: {
        fr: "https://www.webworks-co.dev/fr/service",
        en: "https://www.webworks-co.dev/en/service",
      },
    },
    openGraph: {
      title: "Nos Services | Webworks & Consulting",
      description: "Agence web et service informatique d'élite : découvrez nos solutions sur mesure pour votre croissance digitale et votre sécurité.",
      url: "https://www.webworks-co.dev/fr/service",
      siteName: "Webworks & Consulting",
      images: [{ url: "/img/favicon_io/favicon-w-white.png", width: 1024, height: 1024, alt: "Nos Services - Webworks & Consulting" }],
      locale: "fr_FR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Nos Services | Webworks & Consulting",
      description: "Votre agence web et de service informatique d'élite : développement web, mobile, IA et cybersécurité.",
      images: ["/img/favicon_io/favicon-w-white.png"],
    },
  },
  en: {
    title: "Our Services | Webworks & Consulting",
    description: "Discover our IT services and web agency solutions: Web, Mobile, AI & Custom Software and Cyber Audit & Security.",
    alternates: {
      canonical: "https://www.webworks-co.dev/en/service",
      languages: {
        fr: "https://www.webworks-co.dev/fr/service",
        en: "https://www.webworks-co.dev/en/service",
      },
    },
    openGraph: {
      title: "Our Services | Webworks & Consulting",
      description: "Web agency and IT services: custom solutions to grow your digital business and secure your systems.",
      url: "https://www.webworks-co.dev/en/service",
      siteName: "Webworks & Consulting",
      images: [{ url: "/img/favicon_io/favicon-w-white.png", width: 1024, height: 1024, alt: "Our Services - Webworks & Consulting" }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Our Services | Webworks & Consulting",
      description: "Your premier web agency for custom web development, mobile apps, AI, and IT services.",
      images: ["/img/favicon_io/favicon-w-white.png"],
    },
  },
};

const copy = {
  fr: {
    title: "Nos",
    titleAccent: "Services.",
    home: "Accueil",
    services: "Services",
    learnMore: "En savoir plus",
    ctaTitle: "PRÊT À LANCER",
    ctaAccent: "VOTRE PROJET ?",
    ctaButton: "Réserver Maintenant",
    items: [
      { title: "Développement Web", icon: "code", href: "/web", desc: "Applications web sur mesure et performantes." },
      { title: "Applications Mobiles", icon: "mobile-alt", href: "/mobile", desc: "Apps iOS & Android natives et hybrides." },
      { title: "IA & Logiciels Métiers", icon: "robot", href: "/desktop", desc: "Intégration d'IA générative et développement d'applications complexes." },
      { title: "Audit & Cybersécurité", icon: "shield-halved", href: "/cybersecurity", desc: "Audits de vulnérabilités applicatives (OWASP) et tests d'intrusion (Pentesting)." },
    ],
  },
  en: {
    title: "Our",
    titleAccent: "Services.",
    home: "Home",
    services: "Services",
    learnMore: "Learn more",
    ctaTitle: "READY TO LAUNCH",
    ctaAccent: "YOUR PROJECT?",
    ctaButton: "Book Now",
    items: [
      { title: "Web Development", icon: "code", href: "/web", desc: "Custom and high-performance web applications." },
      { title: "Mobile Apps", icon: "mobile-alt", href: "/mobile", desc: "Native and hybrid iOS & Android apps." },
      { title: "AI & Custom Software", icon: "robot", href: "/desktop", desc: "Generative AI integration and complex application development." },
      { title: "Audit & Cybersecurity", icon: "shield-halved", href: "/cybersecurity", desc: "Application vulnerability audits (OWASP) and penetration testing (Pentesting)." },
    ],
  },
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return metadataByLocale[locale];
}

export default async function Service() {
  const locale = await getLocale();
  const t = copy[locale];
  const services = t.items;

  return (
    <div className="pt-40">
      {/* 1. Page Header */}
      <section className="bg-gray-50 py-16 md:py-24 mb-12 md:mb-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-4 md:mb-6">{t.title} <br /> <span className="gradient-text">{t.titleAccent}</span></h1>
          <nav className="flex justify-center space-x-4 text-[10px] md:text-sm font-bold uppercase tracking-widest text-foreground/40">
            <Link href={`/${locale}`} className="hover:text-primary transition-colors">{t.home}</Link>
            <span>/</span>
            <span className="text-primary">{t.services}</span>
          </nav>
        </div>
      </section>

      {/* 2. Service Grid */}
      <section className="pb-16 md:pb-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 max-w-5xl mx-auto">
            {services.map((service, idx) => (
              <div key={idx} className="group bg-white p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] shadow-xl hover:shadow-2xl transition-all border border-gray-100 hover:-translate-y-2">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gray-50 rounded-xl md:rounded-2xl flex items-center justify-center mb-6 md:mb-10 group-hover:bg-primary group-hover:text-white transition-all">
                  <i className={`fa fa-${service.icon} text-xl md:text-2xl`}></i>
                </div>
                <h3 className="text-2xl md:text-3xl font-black mb-4 uppercase tracking-tighter">{service.title}</h3>
                <p className="text-base md:text-lg text-foreground/80 mb-8 md:mb-10 leading-relaxed">{service.desc}</p>
                <Link href={`/${locale}${service.href}`} className="text-primary font-black uppercase tracking-widest text-[10px] md:text-xs inline-flex items-center group-hover:translate-x-2 transition-transform">
                  {t.learnMore} <i className="fa fa-arrow-right ml-2"></i>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Booking CTA */}
      <section className="py-16 md:py-32 bg-black text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-6xl font-black mb-8 md:mb-10 uppercase tracking-tighter leading-tight md:leading-none">{t.ctaTitle} <br /> <span className="text-primary">{t.ctaAccent}</span></h2>
          <Link href={`/${locale}/booking`} className="bg-primary text-white px-8 md:px-12 py-5 md:py-6 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-transform inline-block shadow-2xl shadow-primary/30 text-xs md:text-base">
            {t.ctaButton}
          </Link>
        </div>
      </section>
    </div>
  );
}
