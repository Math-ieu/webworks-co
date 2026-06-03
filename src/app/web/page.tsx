import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getLocale } from "@/i18n/locale";
import type { Locale } from "@/i18n/config";

const metadataByLocale: Record<Locale, Metadata> = {
  fr: {
    title: "Développement Web | Webworks & Consulting",
    description: "Votre agence web de référence spécialisée en service informatique de pointe pour la création de sites vitrines, e-commerce et applications SaaS performantes avec Next.js.",
    alternates: {
      canonical: "https://www.webworks-co.dev/fr/web",
      languages: {
        fr: "https://www.webworks-co.dev/fr/web",
        en: "https://www.webworks-co.dev/en/web",
      },
    },
    openGraph: {
      title: "Développement Web | Webworks & Consulting",
      description: "Des applications et sites web conçus sur mesure par notre agence web pour propulser votre activité.",
      url: "https://www.webworks-co.dev/fr/web",
      siteName: "Webworks & Consulting",
      images: [{ url: "/img/favicon_io/favicon-w-white.png", width: 1024, height: 1024, alt: "Développement Web - Webworks & Consulting" }],
      locale: "fr_FR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Développement Web | Webworks & Consulting",
      description: "Votre agence web de premier plan pour votre service informatique : développement web et SaaS.",
      images: ["/img/favicon_io/favicon-w-white.png"],
    },
  },
  en: {
    title: "Web Development | Webworks & Consulting",
    description: "Your leading web agency offering premier IT services for high-performance showcase, SaaS, and e-commerce websites built with Next.js.",
    alternates: {
      canonical: "https://www.webworks-co.dev/en/web",
      languages: {
        fr: "https://www.webworks-co.dev/fr/web",
        en: "https://www.webworks-co.dev/en/web",
      },
    },
    openGraph: {
      title: "Web Development | Webworks & Consulting",
      description: "Custom websites and web applications designed by our web agency to accelerate your business growth.",
      url: "https://www.webworks-co.dev/en/web",
      siteName: "Webworks & Consulting",
      images: [{ url: "/img/favicon_io/favicon-w-white.png", width: 1024, height: 1024, alt: "Web Development - Webworks & Consulting" }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Web Development | Webworks & Consulting",
      description: "Top-tier web agency and IT services provider: high-performance websites, SaaS, and e-commerce.",
      images: ["/img/favicon_io/favicon-w-white.png"],
    },
  },
};

const copy = {
  fr: {
    title: "Développement",
    titleAccent: "Web.",
    home: "Accueil",
    services: "Services",
    page: "Web",
    expertise: "Expertise Web",
    heading: "Des sites qui",
    headingAccent: "Convertissent.",
    body:
      "Chez Webworks & Co, nous ne nous contentons pas de créer des sites web. Nous concevons des outils de croissance. Que vous ayez besoin d'un site vitrine élégant, d'une boutique e-commerce robuste ou d'une application SaaS complexe, notre équipe utilise les dernières technologies (Next.js, React, Node.js) pour garantir excellence et performance.",
    highlights: [
      { label: "Architecture Moderne", icon: "layer-group" },
      { label: "Vitesse de Chargement Ultra-rapide", icon: "rocket" },
    ],
    features: [
      { title: "Design Responsive", desc: "Adaptation parfaite sur tous les écrans (mobile, tablette, desktop)." },
      { title: "Performance & Vitesse", desc: "Optimisation du temps de chargement pour une expérience fluide." },
      { title: "SEO Optimisé", desc: "Structure pensée pour un meilleur référencement sur Google." },
      { title: "Sécurité Maximale", desc: "Protection contre les cyberattaques et certificats SSL inclus." },
      { title: "E-commerce & SaaS", desc: "Boutiques en ligne et applications métiers complexes." },
      { title: "Support Continu", desc: "Maintenance et mises à jour régulières de votre plateforme." },
    ],
    pricingLabel: "Tarification Web",
    pricingTitle: "Nos Formules",
    pricingTitleAccent: "Sur Mesure.",
    plans: [
      { title: "Pack Vitrine", price: "500", desc: "Idéal pour présenter votre activité.", features: ["Jusqu'à 5 pages", "Design Responsive", "Formulaire de contact", "SEO Google Basique"], popular: false },
      { title: "Pack E-commerce", price: "1200", desc: "Vendez vos produits en ligne.", features: ["Boutique complète", "Gestion des stocks", "Paiement sécurisé", "Formation admin"], popular: true },
      { title: "Sur Mesure", price: "Contact", desc: "Applications métiers complexes.", features: ["Architecture SaaS", "API & Intégrations", "Sécurité avancée", "Accompagnement dédié"], popular: false },
    ],
    startProject: "Démarrer le projet",
    ctaTitle: "PRÊT À CRÉER",
    ctaAccent: "VOTRE SITE ?",
    ctaButton: "Demander un Devis Gratuit",
  },
  en: {
    title: "Web",
    titleAccent: "Development.",
    home: "Home",
    services: "Services",
    page: "Web",
    expertise: "Web Expertise",
    heading: "Websites that",
    headingAccent: "Convert.",
    body:
      "At Webworks & Co, we do more than build websites. We craft growth tools. Whether you need a sleek showcase site, a robust e-commerce store, or a complex SaaS app, our team uses the latest technologies (Next.js, React, Node.js) to deliver excellence and performance.",
    highlights: [
      { label: "Modern Architecture", icon: "layer-group" },
      { label: "Ultra-fast Load Speed", icon: "rocket" },
    ],
    features: [
      { title: "Responsive Design", desc: "Perfect adaptation across mobile, tablet and desktop." },
      { title: "Performance & Speed", desc: "Optimized load times for a smooth experience." },
      { title: "SEO Optimized", desc: "Structure designed for better Google rankings." },
      { title: "Maximum Security", desc: "Protection against cyberattacks and SSL certificates included." },
      { title: "E-commerce & SaaS", desc: "Online stores and complex business applications." },
      { title: "Continuous Support", desc: "Maintenance and regular updates for your platform." },
    ],
    pricingLabel: "Web Pricing",
    pricingTitle: "Custom",
    pricingTitleAccent: "Plans.",
    plans: [
      { title: "Showcase Pack", price: "500", desc: "Ideal for presenting your business.", features: ["Up to 5 pages", "Responsive design", "Contact form", "Basic Google SEO"], popular: false },
      { title: "E-commerce Pack", price: "1200", desc: "Sell your products online.", features: ["Complete store", "Inventory management", "Secure payments", "Admin training"], popular: true },
      { title: "Custom", price: "Contact", desc: "Complex business applications.", features: ["SaaS architecture", "API & integrations", "Advanced security", "Dedicated support"], popular: false },
    ],
    startProject: "Start the project",
    ctaTitle: "READY TO BUILD",
    ctaAccent: "YOUR WEBSITE?",
    ctaButton: "Request a Free Quote",
  },
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return metadataByLocale[locale];
}

export default async function WebService() {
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
            <Link href={`/${locale}`} className="hover:text-primary transition-colors">{t.home}</Link>
            <span>/</span>
            <Link href={`/${locale}/service`} className="hover:text-primary transition-colors">{t.services}</Link>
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
              <div className="space-y-4">
                {t.highlights.map((item) => (
                  <div key={item.label} className="flex items-center space-x-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-xl md:rounded-2xl flex items-center justify-center text-primary">
                      <i className={`fa fa-${item.icon} text-sm md:text-base`}></i>
                    </div>
                    <span className="font-black uppercase tracking-widest text-[10px] md:text-sm">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 w-full h-[300px] md:h-[500px] relative">
              <div className="rounded-[2rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl w-full h-full relative">
                <Image 
                  src="/img/dev_web_mobile.jpg" 
                  alt="Web Development" 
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
                  <i className="fa fa-check text-base md:text-xl"></i>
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {t.plans.map((plan, i) => (
              <div key={i} className={`bg-white p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] shadow-xl border ${plan.popular ? 'border-primary' : 'border-gray-100'} hover:-translate-y-4 transition-all duration-500`}>
                <h4 className="text-xl md:text-2xl font-black uppercase mb-4 tracking-tighter">{plan.title}</h4>
                <p className="text-xs md:text-sm text-foreground/60 mb-6 md:mb-8 font-bold">{plan.desc}</p>
                <div className="flex items-baseline mb-8 md:mb-10">
                  {plan.price !== "Contact" && <span className="text-xl md:text-2xl font-black text-primary mr-1">$</span>}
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
                <Link href={`/${locale}/booking`} className={`w-full py-4 md:py-5 rounded-xl md:rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-xs text-center inline-block transition-all ${plan.popular ? 'bg-primary text-white shadow-xl shadow-primary/30' : 'bg-black text-white hover:bg-primary'}`}>
                  {t.startProject}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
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
