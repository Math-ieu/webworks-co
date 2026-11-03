import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import JsonLd, { getBreadcrumbSchema, getServiceSchema, getFAQSchema } from "@/components/JsonLd";
import PricingSection from "@/components/PricingSection";
import FaqSection from "@/components/FaqSection";
import { mobilePlans } from "@/data/pricing";
import { mobileFaqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Création d'Applications Mobiles au Maroc & International | Webworks & Co",
  description:
    "Développement d'applications mobiles iOS & Android (React Native, Flutter) à Casablanca, au Maroc et à l'international. Déploiement App Store et Google Play garanti.",
  alternates: {
    canonical: "https://www.webworks-co.dev/developpement-mobile",
    languages: {
      "fr-MA": "https://www.webworks-co.dev/developpement-mobile",
      "fr-FR": "https://www.webworks-co.dev/developpement-mobile",
      "x-default": "https://www.webworks-co.dev/developpement-mobile",
    },
  },
  openGraph: {
    title: "Applications Mobiles au Maroc & International | Webworks & Co",
    description:
      "Votre agence à Casablanca pour concevoir des applications mobiles performantes (iOS & Android). Présence au Maroc et déploiement mondial.",
    url: "https://www.webworks-co.dev/developpement-mobile",
    siteName: "Webworks & Consulting",
    images: [
      {
        url: "https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png",
        width: 1024,
        height: 1024,
        alt: "Applications Mobiles - Webworks & Consulting",
      },
    ],
    locale: "fr_MA",
    alternateLocale: ["fr_FR", "en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Applications Mobiles au Maroc & International | Webworks & Co",
    description:
      "Création d'applications iOS & Android performantes (React Native, Flutter) au Maroc et à l'international.",
    images: ["https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png"],
  },
};

const featuresList = [
  { title: "iOS & Android Multiplateforme", desc: "Développement natif ou cross-platform (React Native/Flutter) pour une présence totale." },
  { title: "Interface Intuitive & Ergonomie", desc: "Design UX/UI soigné, optimisé pour les usages mobiles modernes au Maroc et dans le monde." },
  { title: "Notifications Push Ciblées", desc: "Engagement utilisateur en temps réel et fidélisation proactive." },
  { title: "Mode Hors-ligne Résilient", desc: "Expérience fluide même en cas de connectivité réseau intermittente." },
  { title: "Paiement Mobile Local & Global", desc: "Intégration sécurisée des passerelles marocaines (CMI) et globales (Apple Pay, Google Pay, Stripe)." },
  { title: "Maintenance & Évolutivité Continue", desc: "Suivi continu, optimisations de versions et conformité aux exigences des stores d'apps." },
];



export default function MobileService() {
  const serviceSchema = getServiceSchema({
    name: "Développement d'Applications Mobiles iOS & Android",
    description:
      "Création d'applications mobiles iOS et Android natives ou hybrides (React Native, Flutter) au Maroc et à l'international.",
    url: "https://www.webworks-co.dev/developpement-mobile",
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Accueil", url: "https://www.webworks-co.dev" },
    { name: "Services", url: "https://www.webworks-co.dev/services" },
    { name: "Applications Mobiles", url: "https://www.webworks-co.dev/developpement-mobile" },
  ]);

  return (
    <div className="pt-28 md:pt-32">
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* Page Header */}
      <section className="bg-[#070b14] text-white py-16 md:py-24 mb-12 md:mb-16 relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 digital-grid-dark opacity-60 pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-primary/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary font-mono text-xs font-semibold mb-4">
            <span>{"//"} SERVICE_02 • MOBILE_ARCHITECTURES</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 text-white">
            Applications <span className="gradient-text">Mobiles.</span>
          </h1>

          <nav className="flex justify-center items-center space-x-3 text-xs font-mono uppercase tracking-widest text-white/50">
            <Link href="/" className="hover:text-primary transition-colors">root</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-primary transition-colors">services</Link>
            <span>/</span>
            <span className="text-primary font-bold">developpement-mobile</span>
          </nav>
        </div>
      </section>

      {/* Content Section */}
      <section className="pb-16 md:pb-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-12 md:gap-16 items-center mb-16 md:mb-24">
            <div className="lg:w-1/2 w-full h-[320px] md:h-[460px] relative order-2 lg:order-1">
              <div className="rounded-3xl overflow-hidden shadow-2xl w-full h-full relative border border-slate-200">
                <Image 
                  src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=80" 
                  alt="Mobile Development" 
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-slate-950/85 backdrop-blur-md border border-white/10 font-mono text-[10px] text-white/80">
                  <span>FRAMEWORKS: REACT NATIVE • FLUTTER • SWIFT • KOTLIN</span>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 order-1 lg:order-2">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs font-semibold mb-4">
                <span>{"//"} ERGONOMIE_&amp;_PERFORMANCE</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 leading-tight tracking-tighter text-slate-900 uppercase">
                Le monde dans <br />
                <span className="gradient-text">La Poche.</span>
              </h2>
              <p className="text-base md:text-lg text-slate-600 leading-relaxed mb-8">
                L&apos;expérience mobile exige une fluidité absolue. Nous concevons des applications iOS et Android qui ne sont pas de simples prototypes, mais des outils stables, sécurisés et utilisés quotidiennement par vos clients et collaborateurs. De l&apos;architecture offline-first à la publication sur l&apos;App Store et Google Play, nous maîtrisons chaque étape.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { title: "iOS", label: "Optimisé Swift & Apple Store" },
                  { title: "Android", label: "Écosystème Google Play" },
                ].map((card) => (
                  <div key={card.title} className="bg-slate-50 p-4 md:p-5 rounded-2xl border border-slate-200/60">
                    <div className="text-primary font-black font-mono text-2xl mb-1">{card.title}</div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{card.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {featuresList.map((f, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-md hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
                <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-700 mb-6 group-hover:bg-primary group-hover:text-white transition-all shadow-xs">
                  <i className="fa fa-mobile-screen-button text-base"></i>
                </div>
                <h3 className="text-xl font-black mb-3 uppercase tracking-tight text-slate-900 group-hover:text-primary transition-colors">{f.title}</h3>
                <p className="text-xs md:text-sm text-slate-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <PricingSection
        tag="// FORFAITS_MOBILES"
        title="Nos Formules"
        highlight="Apps Mobiles."
        description="Des forfaits tout compris (iOS & Android) pour startups, PME et grands comptes au Maroc et à l'international."
        plans={mobilePlans}
      />

      {/* FAQ Section */}
      <JsonLd data={getFAQSchema(mobileFaqs)} />
      <FaqSection 
        badge="// FAQ_SERVICE" 
        title="Questions Fréquentes" 
        highlight="Développement Mobile."
        description="Technologies cross-platform (React Native / Flutter), soumission App Store, mode offline et modes de paiement."
        faqs={mobileFaqs} 
      />

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-[#070b14] text-white relative overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 digital-dots-dark opacity-30 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary font-mono text-xs font-semibold mb-6">
            <span>● PROJET_MOBILE_SUR_MESURE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 uppercase tracking-tighter leading-tight">
            PRÊT À LANCER <br />
            <span className="text-primary">VOTRE APP MOBILE ?</span>
          </h2>
          <p className="text-white/70 text-base md:text-lg mb-8 leading-relaxed max-w-xl mx-auto">
            Bénéficiez de l&apos;expertise de nos ingénieurs pour prototyper et développer votre application iOS et Android.
          </p>
          <Link 
            href="/reservation" 
            className="bg-primary hover:bg-primary-dark text-white px-8 md:px-10 py-4 rounded-full font-black uppercase tracking-widest transition-all shadow-xl shadow-primary/30 text-xs md:text-sm inline-flex items-center space-x-2"
          >
            <span>Commencer mon projet mobile</span>
            <i className="fa fa-arrow-right text-xs" aria-hidden="true"></i>
          </Link>
        </div>
      </section>
    </div>
  );
}
