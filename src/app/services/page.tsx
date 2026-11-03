import type { Metadata } from "next";
import Link from "next/link";
import JsonLd, { getBreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Nos Services d'Ingénierie & Numérique | Webworks & Co Casablanca",
  description:
    "Prestations d'élite au Maroc et à l'international : développement web Next.js, applications mobiles, IA & Big Data et audit cybersécurité OWASP/DGSSI.",
  alternates: {
    canonical: "https://www.webworks-co.dev/services",
    languages: {
      "fr-MA": "https://www.webworks-co.dev/services",
      "fr-FR": "https://www.webworks-co.dev/services",
      "x-default": "https://www.webworks-co.dev/services",
    },
  },
  openGraph: {
    title: "Nos Services d'Ingénierie & Numérique | Webworks & Co",
    description:
      "Agence web et cabinet de cybersécurité d'élite à Casablanca et à l'international : découvrez nos 4 pôles d'expertise logicielle.",
    url: "https://www.webworks-co.dev/services",
    siteName: "Webworks & Consulting",
    images: [
      {
        url: "https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png",
        width: 1024,
        height: 1024,
        alt: "Nos Services - Webworks & Consulting",
      },
    ],
    locale: "fr_MA",
    alternateLocale: ["fr_FR", "en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nos Services d'Ingénierie & Numérique | Webworks & Co",
    description:
      "Votre agence web et d'ingénierie logicielle d'élite : développement web, mobile, IA et cybersécurité au Maroc et dans le monde.",
    images: ["https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png"],
  },
};

const servicesList = [
  {
    code: "01.WEB",
    tag: "// ARCHITECTURE & CLOUD",
    stack: "Next.js • React • TypeScript • Node.js",
    title: "Développement Web",
    icon: "code",
    href: "/developpement-web",
    desc: "Applications web sur mesure, sécurisées et hautement performantes pour les entreprises ambitieuses.",
  },
  {
    code: "02.MOBILE",
    tag: "// CROSS-PLATFORM & NATIVE",
    stack: "React Native • Flutter • iOS • Android",
    title: "Applications Mobiles",
    icon: "mobile-screen-button",
    href: "/developpement-mobile",
    desc: "Apps iOS & Android natives et cross-platform intuitives, ergonomiques et résilientes.",
  },
  {
    code: "03.AI_CORE",
    tag: "// DATA & MACHINE LEARNING",
    stack: "Python • LLM • Big Data • REST APIs",
    title: "IA & Logiciels Métiers",
    icon: "brain",
    href: "/logiciel-sur-mesure",
    desc: "Intégration d'IA générative, automatisation intelligente et progiciels métiers sur-mesure.",
  },
  {
    code: "04.CYBER",
    tag: "// AUDIT & DEVSECOPS",
    stack: "OWASP Top 10 • Pentest • Hardening",
    title: "Audit & Cybersécurité",
    icon: "shield-halved",
    href: "/cybersecurite",
    desc: "Audits de vulnérabilités applicatives (OWASP), tests d'intrusion méthodiques et sécurisation de code source.",
  },
];

export default function Service() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Accueil", url: "https://www.webworks-co.dev" },
    { name: "Services", url: "https://www.webworks-co.dev/services" },
  ]);

  return (
    <div className="pt-28 md:pt-32">
      <JsonLd data={breadcrumbSchema} />

      {/* 1. Page Header with Tech Dark Banner */}
      <section className="bg-[#070b14] text-white py-16 md:py-24 mb-12 md:mb-16 relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 digital-grid-dark opacity-60 pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-primary/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary font-mono text-xs font-semibold mb-4">
            <span>{"//"} DOMAINES_D_EXPERTISES</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 text-white">
            Nos <span className="gradient-text">Services.</span>
          </h1>

          <nav className="flex justify-center items-center space-x-3 text-xs font-mono uppercase tracking-widest text-white/50">
            <Link href="/" className="hover:text-primary transition-colors">root</Link>
            <span>/</span>
            <span className="text-primary font-bold">services</span>
          </nav>
        </div>
      </section>

      {/* 2. Service Grid */}
      <section className="pb-20 md:pb-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
            {servicesList.map((service, idx) => (
              <div 
                key={idx} 
                className="group bg-white p-8 md:p-10 rounded-3xl shadow-md hover:shadow-xl transition-all duration-300 border border-slate-200/80 hover:border-primary/40 relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100 font-mono text-[10px] text-slate-400">
                    <span className="font-bold text-primary">[{service.code}]</span>
                    <span>{service.tag}</span>
                  </div>

                  <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-800 mb-6 group-hover:bg-primary group-hover:text-white transition-all shadow-xs">
                    <i className={`fa fa-${service.icon} text-lg`}></i>
                  </div>

                  <h2 className="text-2xl font-black mb-2 uppercase tracking-tight text-slate-900 group-hover:text-primary transition-colors">
                    {service.title}
                  </h2>

                  <div className="font-mono text-[11px] text-primary font-semibold mb-4">
                    {service.stack}
                  </div>

                  <p className="text-sm text-slate-600 mb-8 leading-relaxed">
                    {service.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <Link 
                    href={service.href} 
                    aria-label={`En savoir plus sur le service ${service.title}`}
                    className="text-primary font-mono font-bold uppercase tracking-wider text-xs inline-flex items-center group-hover:text-primary-dark"
                  >
                    <span>Découvrir nos solutions &amp; tarifs</span>
                    <i className="fa fa-arrow-right ml-2 text-[10px] group-hover:translate-x-1 transition-transform" aria-hidden="true"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Booking CTA Console */}
      <section className="py-20 md:py-28 bg-[#070b14] text-white relative overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 digital-dots-dark opacity-30 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary font-mono text-xs font-semibold mb-6">
            <span>● PROJET_SUR_MESURE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter leading-tight">
            PRÊT À LANCER <br />
            <span className="text-primary">VOTRE PROJET ?</span>
          </h2>

          <p className="text-white/70 text-base md:text-lg mb-8 leading-relaxed max-w-xl mx-auto">
            Discutez directement de vos spécifications techniques avec nos ingénieurs diplômés d&apos;État.
          </p>

          <Link 
            href="/reservation" 
            className="bg-primary hover:bg-primary-dark text-white px-8 md:px-10 py-4 rounded-full font-black uppercase tracking-widest transition-all shadow-xl shadow-primary/30 hover:shadow-primary/50 text-xs md:text-sm inline-flex items-center space-x-2"
          >
            <span>Réserver un créneau d&apos;échange</span>
            <i className="fa fa-arrow-right text-xs" aria-hidden="true"></i>
          </Link>
        </div>
      </section>
    </div>
  );
}
