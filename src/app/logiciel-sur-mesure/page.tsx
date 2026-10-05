import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import JsonLd, { getBreadcrumbSchema, getServiceSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Intelligence Artificielle & Applications Métiers | Webworks & Consulting",
  description:
    "Développement de logiciels métiers et intégration d'IA générative (LLM, RAG, agents autonomes) au Maroc et dans le monde par Webworks & Consulting.",
  alternates: {
    canonical: "https://www.webworks-co.dev/logiciel-sur-mesure",
  },
  openGraph: {
    title: "IA & Applications Métiers | Webworks & Consulting",
    description:
      "Votre agence web spécialisée en service informatique, IA de pointe et solutions logicielles sur mesure au Maroc et dans le monde.",
    url: "https://www.webworks-co.dev/logiciel-sur-mesure",
    siteName: "Webworks & Consulting",
    images: [
      {
        url: "https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png",
        width: 1024,
        height: 1024,
        alt: "IA & Applications Métiers - Webworks & Consulting",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IA & Applications Métiers | Webworks & Consulting",
    description:
      "Votre agence web pour un service informatique d'exception : intégration d'IA et logiciels métiers au Maroc et ailleurs.",
    images: ["https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png"],
  },
};

const featuresList = [
  { title: "Intégration d'IA & LLM", desc: "Intégration avancée de modèles de langage (OpenAI, Claude, Llama) adaptés à vos données métiers spécifiques." },
  { title: "Agents IA Autonomes", desc: "Conception d'agents capables de planifier, de chaîner des actions complexes et d'automatiser vos tâches de bout en bout." },
  { title: "Ingénierie Big Data", desc: "Pipelines de traitement de données de masse (ETL), architectures distribuées et bases vectorielles (RAG)." },
  { title: "Logiciels Métiers Riches", desc: "Systèmes CRM, ERP et outils d'aide à la décision à forte valeur ajoutée avec algorithmes prédictifs intégrés." },
  { title: "Hébergement Local d'IA", desc: "Déploiement de modèles génératifs open-source sur vos serveurs privés (On-Premise) pour une confidentialité absolue." },
  { title: "Visualisation de Données", desc: "Tableaux de bord analytiques performants et réactifs pour piloter vos métriques stratégiques en temps réel." },
];

const plansList = [
  { title: "Pack Standard AI", price: "800", desc: "Idéal pour intégrer un modèle de base ou automatiser un flux métier.", features: ["Intégration API LLM (OpenAI/Claude)", "Interface web utilisateur fluide", "Base de données relationnelle sécurisée", "Support de démarrage 2 mois"], popular: false },
  { title: "Pack Pro Enterprise", price: "1500", desc: "Application métier IA complète et agents de production.", features: ["Agent IA autonome avec workflow complexe", "Intégration RAG (base de connaissances interne)", "Base vectorielle performante dédiée", "Support & maintenance prioritaire 6 mois"], popular: true },
];

export default function DesktopService() {
  const serviceSchema = getServiceSchema({
    name: "Intelligence Artificielle & Logiciels Métiers",
    description:
      "Développement de logiciels métiers sur mesure, intégration d'IA générative, LLMs on-premise, RAG et Big Data au Maroc et à l'international.",
    url: "https://www.webworks-co.dev/logiciel-sur-mesure",
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Accueil", url: "https://www.webworks-co.dev" },
    { name: "Services", url: "https://www.webworks-co.dev/services" },
    { name: "IA & Logiciels Métiers", url: "https://www.webworks-co.dev/logiciel-sur-mesure" },
  ]);

  return (
    <div className="pt-40">
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />
      {/* Page Header */}
      <section className="bg-gray-50 py-16 md:py-24 mb-12 md:mb-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-4 md:mb-6">IA & <br /> <span className="gradient-text">Solutions Métier.</span></h1>
          <nav className="flex justify-center space-x-4 text-[10px] md:text-sm font-bold uppercase tracking-widest text-foreground/40">
            <Link href="/" className="hover:text-primary transition-colors">Accueil</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-primary transition-colors">Services</Link>
            <span>/</span>
            <span className="text-primary">IA & Logiciels</span>
          </nav>
        </div>
      </section>

      {/* Content Section */}
      <section className="pb-16 md:pb-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-12 md:gap-20 items-center mb-16 md:mb-32">
            <div className="lg:w-1/2">
              <h6 className="text-primary font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 md:mb-6 text-xs md:text-sm">IA &amp; Ingénierie de Données</h6>
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-6 md:mb-8 leading-tight md:leading-none tracking-tighter uppercase">Propulsez vos outils <br /> <span className="gradient-text">Avec l&apos;Intelligence Artificielle.</span></h2>
              <p className="text-lg md:text-xl text-foreground/80 leading-relaxed mb-8 md:mb-10">
                Les applications modernes requièrent une intelligence intégrée et une capacité à traiter les données de masse en temps réel. Nous développons des architectures logicielles sur mesure s&apos;appuyant sur des modèles génératifs (LLM), des agents IA autonomes et des pipelines Big Data robustes. Automatisez vos flux opérationnels complexes avec des outils d&apos;une efficacité de pointe.
              </p>
              <div className="space-y-4 md:space-y-6">
                <div className="p-4 md:p-6 bg-gray-50 rounded-2xl md:rounded-3xl border border-gray-100">
                  <h4 className="font-black mb-1 md:mb-2 uppercase tracking-tight text-sm md:text-base">IA Générative &amp; Agents Autonomes</h4>
                  <p className="text-[10px] md:text-sm text-foreground/60">Intégration sur mesure de LLMs et d&apos;agents intelligents adaptés à vos données privées.</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 w-full h-[300px] md:h-[500px] relative">
              <div className="rounded-[2rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl w-full h-full relative">
                <Image 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80" 
                  alt="AI & Data Engineering" 
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            {featuresList.map((f, i) => (
              <div key={i} className="bg-white p-8 md:p-10 rounded-[2rem] md:rounded-[3rem] border border-gray-100 shadow-xl hover:shadow-2xl transition-all group">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-gray-50 rounded-xl md:rounded-2xl flex items-center justify-center mb-6 md:mb-8 group-hover:bg-primary group-hover:text-white transition-all">
                  <i className="fa fa-robot text-base md:text-xl"></i>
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
            <h6 className="text-primary font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 text-xs md:text-sm">Forfaits Logiciel & IA</h6>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black leading-tight md:leading-none tracking-tighter uppercase">Nos Solutions <br /> <span className="gradient-text">Ingénierie & IA.</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 max-w-4xl mx-auto">
            {plansList.map((plan, i) => (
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
                <Link href="/reservation" className={`w-full py-4 md:py-5 rounded-xl md:rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-xs text-center inline-block transition-all ${plan.popular ? 'bg-primary text-white shadow-xl shadow-primary/30' : 'bg-black text-white hover:bg-primary'}`}>
                  Commander
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 md:py-32 bg-black text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-6xl font-black mb-8 md:mb-10 uppercase tracking-tighter leading-tight md:leading-none">BESOIN D&apos;UNE APPLICATION <br /> <span className="text-primary">INTELLIGENTE ET SÉCURISÉE ?</span></h2>
          <Link href="/reservation" className="bg-primary text-white px-8 md:px-12 py-5 md:py-6 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-transform inline-block shadow-2xl shadow-primary/30 text-xs md:text-base">
            Étudier mon projet IA / Métier
          </Link>
        </div>
      </section>
    </div>
  );
}
