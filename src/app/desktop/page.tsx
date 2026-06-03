import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getLocale } from "@/i18n/locale";
import type { Locale } from "@/i18n/config";

const metadataByLocale: Record<Locale, Metadata> = {
  fr: {
    title: "Intelligence Artificielle & Applications Métiers | Webworks & Consulting",
    description: "Service informatique de pointe proposé par notre agence web : développement d'applications métiers sur mesure, intégration d'IA, LLMs on-premise et Big Data.",
    alternates: {
      canonical: "https://www.webworks-co.dev/fr/desktop",
      languages: {
        fr: "https://www.webworks-co.dev/fr/desktop",
        en: "https://www.webworks-co.dev/en/desktop",
      },
    },
    openGraph: {
      title: "IA & Applications Métiers | Webworks & Consulting",
      description: "Votre agence web spécialisée en service informatique, IA de pointe et solutions logicielles sur mesure pour votre entreprise.",
      url: "https://www.webworks-co.dev/fr/desktop",
      siteName: "Webworks & Consulting",
      images: [{ url: "/img/favicon_io/favicon-w-white.png", width: 1024, height: 1024, alt: "IA & Applications Métiers - Webworks & Consulting" }],
      locale: "fr_FR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "IA & Applications Métiers | Webworks & Consulting",
      description: "Votre agence web pour un service informatique d'exception : intégration d'IA et logiciels métiers.",
      images: ["/img/favicon_io/favicon-w-white.png"],
    },
  },
  en: {
    title: "AI & Custom Applications | Webworks & Consulting",
    description: "Advanced IT services from our web agency: custom business application development, AI integration, on-premise LLMs, and Big Data scaling.",
    alternates: {
      canonical: "https://www.webworks-co.dev/en/desktop",
      languages: {
        fr: "https://www.webworks-co.dev/fr/desktop",
        en: "https://www.webworks-co.dev/en/desktop",
      },
    },
    openGraph: {
      title: "AI & Custom Applications | Webworks & Consulting",
      description: "Your specialized web agency for custom computing, AI integration, and enterprise IT services.",
      url: "https://www.webworks-co.dev/en/desktop",
      siteName: "Webworks & Consulting",
      images: [{ url: "/img/favicon_io/favicon-w-white.png", width: 1024, height: 1024, alt: "AI & Custom Applications - Webworks & Consulting" }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "AI & Custom Applications | Webworks & Consulting",
      description: "Your web agency for elite IT services: advanced AI integration and custom business software.",
      images: ["/img/favicon_io/favicon-w-white.png"],
    },
  },
};

const copy = {
  fr: {
    title: "IA &",
    titleAccent: "Solutions Métier.",
    home: "Accueil",
    services: "Services",
    page: "IA & Logiciels",
    expertise: "IA & Ingénierie de Données",
    heading: "Propulsez vos outils",
    headingAccent: "Avec l'Intelligence Artificielle.",
    body: "Les applications modernes requièrent une intelligence intégrée et une capacité à traiter les données de masse en temps réel. Nous développons des architectures logicielles sur mesure s'appuyant sur des modèles génératifs (LLM), des agents IA autonomes et des pipelines Big Data robustes. Automatisez vos flux opérationnels complexes avec des outils d'une efficacité de pointe.",
    highlightTitle: "IA Générative & Agents Autonomes",
    highlightDesc: "Intégration sur mesure de LLMs et d'agents intelligents adaptés à vos données privées.",
    features: [
      { title: "Intégration d'IA & LLM", desc: "Intégration avancée de modèles de langage (OpenAI, Claude, Llama) adaptés à vos données métiers spécifiques." },
      { title: "Agents IA Autonomes", desc: "Conception d'agents capables de planifier, de chaîner des actions complexes et d'automatiser vos tâches de bout en bout." },
      { title: "Ingénierie Big Data", desc: "Pipelines de traitement de données de masse (ETL), architectures distribuées et bases vectorielles (RAG)." },
      { title: "Logiciels Métiers Riches", desc: "Systèmes CRM, ERP et outils d'aide à la décision à forte valeur ajoutée avec algorithmes prédictifs intégrés." },
      { title: "Hébergement Local d'IA", desc: "Déploiement de modèles génératifs open-source sur vos serveurs privés (On-Premise) pour une confidentialité absolue." },
      { title: "Visualisation de Données", desc: "Tableaux de bord analytiques performants et réactifs pour piloter vos métriques stratégiques en temps réel." },
    ],
    pricingLabel: "Forfaits Logiciel & IA",
    pricingTitle: "Nos Solutions",
    pricingTitleAccent: "Ingénierie & IA.",
    plans: [
      { title: "Pack Standard AI", price: "800", desc: "Idéal pour intégrer un modèle de base ou automatiser un flux métier.", features: ["Intégration API LLM (OpenAI/Claude)", "Interface web utilisateur fluide", "Base de données relationnelle sécurisée", "Support de démarrage 2 mois"], popular: false },
      { title: "Pack Pro Enterprise", price: "1500", desc: "Application métier IA complète et agents de production.", features: ["Agent IA autonome avec workflow complexe", "Intégration RAG (base de connaissances interne)", "Base vectorielle performante dédiée", "Support & maintenance prioritaire 6 mois"], popular: true },
    ],
    order: "Commander",
    ctaTitle: "BESOIN D'UNE APPLICATION",
    ctaAccent: "INTELLIGENTE ET SÉCURISÉE ?",
    ctaButton: "Étudier mon projet IA / Métier",
  },
  en: {
    title: "AI &",
    titleAccent: "Business Solutions.",
    home: "Home",
    services: "Services",
    page: "AI & Software",
    expertise: "AI & Data Engineering",
    heading: "Empower your business",
    headingAccent: "With Artificial Intelligence.",
    body: "Modern systems demand integrated intelligence and the ability to process massive datasets in real time. We build bespoke software solutions powered by generative models (LLMs), autonomous AI agents, and robust Big Data pipelines. Automate your most complex workflows with state-of-the-art software systems.",
    highlightTitle: "Generative AI & Autonomous Agents",
    highlightDesc: "Custom integration of LLMs and intelligent agents tailored to your private data.",
    features: [
      { title: "AI & LLM Integration", desc: "Advanced integration of state-of-the-art language models (OpenAI, Claude, Llama) adapted to your domain." },
      { title: "Autonomous AI Agents", desc: "Designing smart agents capable of planning, executing complex multi-step workflows, and automating tasks." },
      { title: "Big Data Engineering", desc: "High-volume data processing pipelines (ETL), distributed database architecture, and vector database indexing." },
      { title: "Intelligent Enterprise Apps", desc: "High-value predictive CRM, ERP, and advanced decision-support business software solutions." },
      { title: "On-Premise AI Deployment", desc: "Hosting open-source generative models on your private servers for absolute privacy and data sovereignty." },
      { title: "Advanced Data Visualization", desc: "High-performance analytical dashboards for real-time tracking of strategic business metrics." },
    ],
    pricingLabel: "Software & AI Pricing",
    pricingTitle: "Our Engineering",
    pricingTitleAccent: " & AI Solutions.",
    plans: [
      { title: "Standard AI Pack", price: "800", desc: "Ideal for basic model integration or automating a business workflow.", features: ["LLM API Integration (OpenAI/Claude)", "Fluid user web interface", "Secure relational database integration", "2 months onboarding support"], popular: false },
      { title: "Pro Enterprise Pack", price: "1500", desc: "Full business application with autonomous agent workflows and RAG.", features: ["Autonomous AI agent with complex workflows", "RAG Integration (internal knowledge bases)", "Dedicated high-performance vector DB", "6 months priority support & maintenance"], popular: true },
    ],
    order: "Order",
    ctaTitle: "NEED AN INTELLIGENT",
    ctaAccent: "AND SECURED APPLICATION?",
    ctaButton: "Discuss my AI / Custom project",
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
            {features.map((f, i) => (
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
                <Link href={`/${locale}/booking`} className={`w-full py-4 md:py-5 rounded-xl md:rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-xs text-center inline-block transition-all ${plan.popular ? 'bg-primary text-white shadow-xl shadow-primary/30' : 'bg-black text-white hover:bg-primary'}`}>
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
          <Link href={`/${locale}/booking`} className="bg-primary text-white px-8 md:px-12 py-5 md:py-6 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-transform inline-block shadow-2xl shadow-primary/30 text-xs md:text-base">
            {t.ctaButton}
          </Link>
        </div>
      </section>
    </div>
  );
}
