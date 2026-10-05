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
    <div className="pt-28 md:pt-32">
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* Page Header */}
      <section className="bg-[#070b14] text-white py-16 md:py-24 mb-12 md:mb-16 relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 digital-grid-dark opacity-60 pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-primary/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary font-mono text-xs font-semibold mb-4">
            <span>{"//"} SERVICE_03 • MACHINE_LEARNING_&amp;_SOFTWARE</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 text-white">
            IA &amp; <span className="gradient-text">Solutions Métier.</span>
          </h1>

          <nav className="flex justify-center items-center space-x-3 text-xs font-mono uppercase tracking-widest text-white/50">
            <Link href="/" className="hover:text-primary transition-colors">root</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-primary transition-colors">services</Link>
            <span>/</span>
            <span className="text-primary font-bold">logiciel-sur-mesure</span>
          </nav>
        </div>
      </section>

      {/* Content Section */}
      <section className="pb-16 md:pb-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-12 md:gap-16 items-center mb-16 md:mb-24">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs font-semibold mb-4">
                <span>{"//"} IA_GÉNÉRATIVE_&amp;_BIG_DATA</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 leading-tight tracking-tighter text-slate-900 uppercase">
                Propulsez vos outils <br />
                <span className="gradient-text">Avec l&apos;Intelligence Artificielle.</span>
              </h2>
              <p className="text-base md:text-lg text-slate-600 leading-relaxed mb-8">
                Les applications modernes requièrent une intelligence intégrée et une capacité à traiter les données de masse en temps réel. Nous développons des architectures logicielles sur mesure s&apos;appuyant sur des modèles génératifs (LLM), des agents IA autonomes et des pipelines Big Data robustes. Automatisez vos flux opérationnels complexes avec des outils d&apos;une efficacité de pointe.
              </p>

              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200/80">
                <div className="flex items-center space-x-2 text-primary font-mono text-xs font-bold mb-1">
                  <i className="fa fa-brain"></i>
                  <span>PIPELINE IA PRIVÉ &amp; RAG SUR-MESURE</span>
                </div>
                <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                  Intégration d&apos;agents intelligents et de bases vectorielles sécurisées branchées directement sur vos bases de connaissances d&apos;entreprise, en toute confidentialité.
                </p>
              </div>
            </div>

            <div className="lg:w-1/2 w-full h-[320px] md:h-[460px] relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl w-full h-full relative border border-slate-200">
                <Image 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80" 
                  alt="AI & Data Engineering" 
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-slate-950/85 backdrop-blur-md border border-white/10 font-mono text-[10px] text-white/80">
                  <span>ARCHITECTURE: IBM DATA CERTIFIED // LLM &amp; RAG ENGINE</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {featuresList.map((f, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-md hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
                <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-700 mb-6 group-hover:bg-primary group-hover:text-white transition-all shadow-xs">
                  <i className="fa fa-brain text-base"></i>
                </div>
                <h3 className="text-xl font-black mb-3 uppercase tracking-tight text-slate-900 group-hover:text-primary transition-colors">{f.title}</h3>
                <p className="text-xs md:text-sm text-slate-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 md:py-28 bg-slate-50/80 digital-grid border-t border-slate-200/60">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 md:mb-20 max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs font-semibold mb-4">
              <span>{"//"} FORFAITS_LOGICIEL_&amp;_IA</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tighter uppercase text-slate-900">
              Nos Solutions <br />
              <span className="gradient-text">Ingénierie &amp; IA.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {plansList.map((plan, i) => (
              <div 
                key={i} 
                className={`bg-white p-8 md:p-10 rounded-3xl shadow-md transition-all duration-300 flex flex-col justify-between relative hover:-translate-y-1 ${
                  plan.popular ? 'border-2 border-primary shadow-xl shadow-primary/15' : 'border border-slate-200/80'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-white px-3.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider shadow-sm">
                    RECOMMANDÉ
                  </div>
                )}

                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-mono text-[10px] text-slate-400 font-bold">AI_SUITE_0{i+1}</span>
                    <span className="font-mono text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">PRODUCTION READY</span>
                  </div>

                  <h3 className="text-xl font-black uppercase mb-2 tracking-tight text-slate-900">{plan.title}</h3>
                  <p className="text-xs text-slate-500 mb-6 font-medium">{plan.desc}</p>

                  <div className="flex items-baseline mb-6 pb-6 border-b border-slate-100">
                    <span className="text-xl font-black text-primary mr-1 font-mono">$</span>
                    <span className="text-3xl md:text-4xl font-black text-slate-900 font-mono tracking-tight">{plan.price}</span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f, j) => (
                      <li key={j} className="flex items-center space-x-3 text-xs font-semibold text-slate-700">
                        <div className="w-4 h-4 bg-emerald-500/10 text-emerald-600 rounded-full flex items-center justify-center text-[8px] shrink-0">
                          <i className="fa fa-check"></i>
                        </div>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link 
                  href="/reservation" 
                  className={`w-full py-3.5 rounded-xl font-black uppercase tracking-widest text-xs text-center inline-block transition-all ${
                    plan.popular 
                      ? 'bg-primary hover:bg-primary-dark text-white shadow-lg shadow-primary/25' 
                      : 'bg-slate-900 hover:bg-primary text-white'
                  }`}
                >
                  Commander ce Pack IA
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-[#070b14] text-white relative overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 digital-dots-dark opacity-30 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary font-mono text-xs font-semibold mb-6">
            <span>● PIPELINE_IA_ENTREPRISE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 uppercase tracking-tighter leading-tight">
            BESOIN D&apos;UNE APPLICATION <br />
            <span className="text-primary">INTELLIGENTE ET SÉCURISÉE ?</span>
          </h2>
          <p className="text-white/70 text-base md:text-lg mb-8 leading-relaxed max-w-xl mx-auto">
            Intégrez des modèles d&apos;IA adaptés à vos règles métiers avec une architecture robuste conçue par nos experts.
          </p>
          <Link 
            href="/reservation" 
            className="bg-primary hover:bg-primary-dark text-white px-8 md:px-10 py-4 rounded-full font-black uppercase tracking-widest transition-all shadow-xl shadow-primary/30 text-xs md:text-sm inline-flex items-center space-x-2"
          >
            <span>Étudier mon projet IA / Métier</span>
            <i className="fa fa-arrow-right text-xs" aria-hidden="true"></i>
          </Link>
        </div>
      </section>
    </div>
  );
}
