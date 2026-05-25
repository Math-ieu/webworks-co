import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getLocale } from "@/i18n/locale";
import type { Locale } from "@/i18n/config";

const metadataByLocale: Record<Locale, Metadata> = {
  fr: {
    title: "Logiciels Desktop | Webworks & Consulting",
    description: "Développement de logiciels sur mesure pour Windows, macOS et Linux s'intégrant à votre matériel.",
    openGraph: {
      title: "Logiciels Desktop | Webworks & Consulting",
      description: "Puissance et stabilité pour vos outils métiers.",
      url: "https://webworks-co.dev/desktop",
      siteName: "Webworks & Consulting",
      images: [{ url: "/img/favicon_io/favicon-w-white.png", width: 1024, height: 1024, alt: "Logiciels Desktop - Webworks & Consulting" }],
      locale: "fr_FR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Logiciels Desktop | Webworks & Consulting",
      description: "Logiciels sur mesure pour Windows, macOS et Linux.",
      images: ["/img/favicon_io/favicon-w-white.png"],
    },
  },
  en: {
    title: "Desktop Software | Webworks & Consulting",
    description: "Custom software for Windows, macOS and Linux that integrates with your hardware.",
    openGraph: {
      title: "Desktop Software | Webworks & Consulting",
      description: "Power and stability for your business tools.",
      url: "https://webworks-co.dev/desktop",
      siteName: "Webworks & Consulting",
      images: [{ url: "/img/favicon_io/favicon-w-white.png", width: 1024, height: 1024, alt: "Desktop Software - Webworks & Consulting" }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Desktop Software | Webworks & Consulting",
      description: "Custom software for Windows, macOS and Linux.",
      images: ["/img/favicon_io/favicon-w-white.png"],
    },
  },
};

const copy = {
  fr: {
    title: "Logiciels",
    titleAccent: "Desktop.",
    home: "Accueil",
    services: "Services",
    page: "Desktop",
    expertise: "Expertise Logicielle",
    heading: "Puissance &",
    headingAccent: "Stabilité.",
    body:
      "Certains besoins métiers exigent la puissance et la robustesse des applications de bureau. Nous développons des logiciels sur mesure pour Windows, macOS et Linux qui s'intègrent parfaitement à votre infrastructure matérielle. Idéal pour la gestion de données massive, le contrôle de processus ou les outils de production spécialisés.",
    highlightTitle: "Outils Métiers Personnalisés",
    highlightDesc: "Conçus spécifiquement pour vos processus internes.",
    features: [
      { title: "Windows & Mac", desc: "Applications natives optimisées pour les systèmes d'exploitation de bureau." },
      { title: "Logiciels de Gestion", desc: "CRM, ERP et outils de gestion de stocks sur mesure." },
      { title: "Performance Locale", desc: "Puissance de calcul maximale sans dépendance totale au cloud." },
      { title: "Intégration Matérielle", desc: "Contrôle direct des périphériques (imprimantes, scanners, etc.)." },
      { title: "Sécurité Hors-ligne", desc: "Possibilité de fonctionner en réseau local fermé pour une confidentialité totale." },
      { title: "Interfaces Riches", desc: "UIs complexes et réactives adaptées aux flux de travail intensifs." },
    ],
    pricingLabel: "Tarification Desktop",
    pricingTitle: "Nos Solutions",
    pricingTitleAccent: "Logiciels.",
    plans: [
      { title: "Pack Standard", price: "800", desc: "Logiciel de gestion basique.", features: ["Gestion de stock", "Interface Windows", "Base de données locale", "Support 2 mois"], popular: false },
      { title: "Pack Pro Suite", price: "1500", desc: "Logiciel métier complet.", features: ["Multi-utilisateurs", "Réseau local/Cloud", "Statistiques avancées", "Support 6 mois"], popular: true },
    ],
    order: "Commander",
    ctaTitle: "BESOIN D'UN LOGICIEL",
    ctaAccent: "SUR MESURE ?",
    ctaButton: "Étudier mon projet Desktop",
  },
  en: {
    title: "Desktop",
    titleAccent: "Software.",
    home: "Home",
    services: "Services",
    page: "Desktop",
    expertise: "Software Expertise",
    heading: "Power &",
    headingAccent: "Stability.",
    body:
      "Some business needs require the power and robustness of desktop applications. We build custom software for Windows, macOS and Linux that integrates seamlessly with your hardware infrastructure. Ideal for heavy data management, process control, or specialized production tools.",
    highlightTitle: "Custom Business Tools",
    highlightDesc: "Designed specifically for your internal processes.",
    features: [
      { title: "Windows & Mac", desc: "Native apps optimized for desktop operating systems." },
      { title: "Management Software", desc: "Custom CRM, ERP and inventory management tools." },
      { title: "Local Performance", desc: "Maximum compute power without full cloud dependency." },
      { title: "Hardware Integration", desc: "Direct control of peripherals (printers, scanners, etc.)." },
      { title: "Offline Security", desc: "Operate on a closed local network for total confidentiality." },
      { title: "Rich Interfaces", desc: "Complex and responsive UIs suited to intensive workflows." },
    ],
    pricingLabel: "Desktop Pricing",
    pricingTitle: "Our Software",
    pricingTitleAccent: "Solutions.",
    plans: [
      { title: "Standard Pack", price: "800", desc: "Basic management software.", features: ["Inventory management", "Windows interface", "Local database", "2 months support"], popular: false },
      { title: "Pro Suite Pack", price: "1500", desc: "Complete business software.", features: ["Multi-user", "Local network/Cloud", "Advanced analytics", "6 months support"], popular: true },
    ],
    order: "Order",
    ctaTitle: "NEED CUSTOM",
    ctaAccent: "SOFTWARE?",
    ctaButton: "Discuss my desktop project",
  },
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return metadataByLocale[locale];
}

export default async function DesktopService() {
  const locale = await getLocale();
  const t = copy[locale];
  const features = t.features;

  return (
    <div className="pt-40">
      {/* Page Header */}
      <section className="bg-gray-50 py-16 md:py-24 mb-12 md:mb-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-4 md:mb-6">{t.title} <br /> <span className="gradient-text">{t.titleAccent}</span></h1>
          <nav className="flex justify-center space-x-4 text-[10px] md:text-sm font-bold uppercase tracking-widest text-foreground/40">
            <Link href="/" className="hover:text-primary transition-colors">{t.home}</Link>
            <span>/</span>
            <Link href="/service" className="hover:text-primary transition-colors">{t.services}</Link>
            <span>/</span>
            <span className="text-primary">{t.page}</span>
          </nav>
        </div>
      </section>

      {/* Content Section */}
      <section className="pb-16 md:pb-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-12 md:gap-20 items-center mb-16 md:mb-32">
            <div className="lg:w-1/2">
              <h6 className="text-primary font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 md:mb-6 text-xs md:text-sm">{t.expertise}</h6>
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-6 md:mb-8 leading-tight md:leading-none tracking-tighter uppercase">{t.heading} <br /> <span className="gradient-text">{t.headingAccent}</span></h2>
              <p className="text-lg md:text-xl text-foreground/80 leading-relaxed mb-8 md:mb-10">{t.body}</p>
              <div className="space-y-4 md:space-y-6">
                <div className="p-4 md:p-6 bg-gray-50 rounded-2xl md:rounded-3xl border border-gray-100">
                  <h4 className="font-black mb-1 md:mb-2 uppercase tracking-tight text-sm md:text-base">{t.highlightTitle}</h4>
                  <p className="text-[10px] md:text-sm text-foreground/60">{t.highlightDesc}</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 w-full h-[300px] md:h-[500px] relative">
              <div className="rounded-[2rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl w-full h-full relative">
                <Image 
                  src="/img/desktop.jpg" 
                  alt="Desktop Development" 
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            {features.map((f, i) => (
              <div key={i} className="bg-white p-8 md:p-10 rounded-[2rem] md:rounded-[3rem] border border-gray-100 shadow-xl hover:shadow-2xl transition-all group">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-gray-50 rounded-xl md:rounded-2xl flex items-center justify-center mb-6 md:mb-8 group-hover:bg-primary group-hover:text-white transition-all">
                  <i className="fa fa-desktop text-base md:text-xl"></i>
                </div>
                <h3 className="text-xl md:text-2xl font-black mb-4 uppercase tracking-tighter">{f.title}</h3>
                <p className="text-sm md:text-base text-foreground/80 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 md:mb-24">
            <h6 className="text-primary font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 text-xs md:text-sm">{t.pricingLabel}</h6>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black leading-tight md:leading-none tracking-tighter uppercase">{t.pricingTitle} <br /> <span className="gradient-text">{t.pricingTitleAccent}</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 max-w-4xl mx-auto">
            {t.plans.map((plan, i) => (
              <div key={i} className={`bg-white p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] shadow-xl border ${plan.popular ? 'border-primary' : 'border-gray-100'} hover:-translate-y-4 transition-all duration-500`}>
                <h4 className="text-xl md:text-2xl font-black uppercase mb-4 tracking-tighter">{plan.title}</h4>
                <p className="text-xs md:text-sm text-foreground/60 mb-6 md:mb-8 font-bold">{plan.desc}</p>
                <div className="flex items-baseline mb-8 md:mb-10">
                  <span className="text-xl md:text-2xl font-black text-primary mr-1">$</span>
                  <span className="text-3xl md:text-4xl font-black text-primary">{plan.price}</span>
                </div>
                <ul className="space-y-3 md:space-y-4 mb-10 md:mb-12">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center space-x-3 md:space-x-4 text-xs md:text-sm font-bold text-foreground/70">
                      <div className="w-4 h-4 md:w-5 md:h-5 bg-primary/10 rounded-full flex items-center justify-center text-primary text-[8px] md:text-[10px]"><i className="fa fa-check"></i></div>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/booking" className={`w-full py-4 md:py-5 rounded-xl md:rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-xs text-center inline-block transition-all ${plan.popular ? 'bg-primary text-white shadow-xl shadow-primary/30' : 'bg-black text-white hover:bg-primary'}`}>
                  {t.order}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 md:py-32 bg-black text-white relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-6xl font-black mb-8 md:mb-10 uppercase tracking-tighter leading-tight md:leading-none">{t.ctaTitle} <br /> <span className="text-primary">{t.ctaAccent}</span></h2>
          <Link href="/booking" className="bg-primary text-white px-8 md:px-12 py-5 md:py-6 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-transform inline-block shadow-2xl shadow-primary/30 text-xs md:text-base">
            {t.ctaButton}
          </Link>
        </div>
      </section>
    </div>
  );
}
