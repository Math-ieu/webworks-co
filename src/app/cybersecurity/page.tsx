import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getLocale } from "@/i18n/locale";
import type { Locale } from "@/i18n/config";

const metadataByLocale: Record<Locale, Metadata> = {
  fr: {
    title: "Audit & Cybersécurité Professionnelle | Webworks & Consulting",
    description: "Service informatique de cybersécurité proposé par notre agence web : tests d'intrusion (Pentesting), audits OWASP Top 10 et architecture sécurisée.",
    alternates: {
      canonical: "https://www.webworks-co.dev/fr/cybersecurity",
      languages: {
        fr: "https://www.webworks-co.dev/fr/cybersecurity",
        en: "https://www.webworks-co.dev/en/cybersecurity",
      },
    },
    openGraph: {
      title: "Audit & Cybersécurité | Webworks & Consulting",
      description: "Votre agence web spécialisée en service informatique de cybersécurité : tests d'intrusion et conformité applicative.",
      url: "https://www.webworks-co.dev/fr/cybersecurity",
      siteName: "Webworks & Consulting",
      images: [{ url: "/img/favicon_io/favicon-w-white.png", width: 1024, height: 1024, alt: "Audit & Cybersécurité - Webworks & Consulting" }],
      locale: "fr_FR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Audit & Cybersécurité | Webworks & Consulting",
      description: "Votre agence web et de service informatique pour sécuriser vos applications et systèmes.",
      images: ["/img/favicon_io/favicon-w-white.png"],
    },
  },
  en: {
    title: "Professional Cyber Audit & Security | Webworks & Consulting",
    description: "Cybersecurity IT services offered by our web agency: penetration testing (Pentesting), OWASP application audits, and secure architecture.",
    alternates: {
      canonical: "https://www.webworks-co.dev/en/cybersecurity",
      languages: {
        fr: "https://www.webworks-co.dev/fr/cybersecurity",
        en: "https://www.webworks-co.dev/en/cybersecurity",
      },
    },
    openGraph: {
      title: "Cybersecurity & Audit | Webworks & Consulting",
      description: "Your web agency for cybersecurity IT services: penetration testing and application security compliance.",
      url: "https://www.webworks-co.dev/en/cybersecurity",
      siteName: "Webworks & Consulting",
      images: [{ url: "/img/favicon_io/favicon-w-white.png", width: 1024, height: 1024, alt: "Cybersecurity & Audit - Webworks & Consulting" }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Cybersecurity & Audit | Webworks & Consulting",
      description: "Elite web agency and cybersecurity IT services to secure your applications and systems.",
      images: ["/img/favicon_io/favicon-w-white.png"],
    },
  },
};

const copy = {
  fr: {
    title: "Audit &",
    titleAccent: "Cybersécurité.",
    home: "Accueil",
    services: "Services",
    page: "Cybersécurité",
    expertise: "Expertise de Sécurité Offensive",
    heading: "Sécurisez vos actifs",
    headingAccent: "Contre toutes les menaces.",
    body:
      "La sécurité n'est pas une option, c'est une fondation. Spécialisés en ingénierie de cyberdéfense, nous menons des audits de vulnérabilités approfondis, des tests d'intrusion (pentesting) réalistes, et concevons des architectures logicielles 'Secure by Design'. Protégez vos données et devancez les attaquants.",
    quote:
      "L'élite de la cybersécurité issue d'une formation d'ingénieurs en cyberdéfense pour blinder votre entreprise.",
    features: [
      { title: "Test d'Intrusion (Pentesting)", desc: "Simulations réelles de cyberattaques pour identifier et corriger les failles avant les pirates." },
      { title: "Audit de Code & OWASP", desc: "Analyse complète du code source et conformité aux standards OWASP Top 10 pour des APIs et Web immunisés." },
      { title: "Durcissement d'Architecture", desc: "Sécurisation réseau, segmentation, politiques de moindres privilèges et isolation de conteneurs." },
      { title: "Sécurisation d'APIs & Cloud", desc: "Mise en place de passerelles d'authentification robuste (OAuth2/JWT) et sécurité des environnements AWS/GCP." },
      { title: "Conformité & RGPD", desc: "Accompagnement à l'alignement des normes ISO 27001, RGPD et règles de l'ANSSI pour la protection des données." },
      { title: "Réponse aux Incidents", desc: "Mise en place de systèmes de détection proactive (SIEM) et protocoles de crise pour contrer les attaques." },
    ],
    pricingLabel: "Tarification Cybersécurité",
    pricingTitle: "Nos Forfaits",
    pricingTitleAccent: "D'Audit Cyber.",
    plans: [
      { title: "Pack Audit Flash", price: "500", desc: "Évaluation rapide de la surface d'attaque.", features: ["Recherche passive de vulnérabilités", "Scan de ports & services exposés", "Rapport de failles prioritaires", "Recommandations de remédiation", "Support par e-mail sous 48h"], popular: false },
      { title: "Pack Pentest Complet", price: "1200", desc: "Test d'intrusion approfondi.", features: ["Pentest d'intrusion applicatif/réseau", "Exploitation sécurisée des failles", "Audit OWASP complet (Web/API/Mobile)", "Rapport d'audit d'élite détaillé", "Session de restitution & support (1 mois)"], popular: true },
      { title: "Audit Sur Mesure", price: "Sur Devis", desc: "Stratégie de sécurité globale.", features: ["Audit d'architecture Cloud & DevOps", "Analyse de conformité ISO 27001 / ANSSI", "Revue sécuritaire complète du code", "Accompagnement DevSecOps continu", "Support incident 24/7 dédié"], popular: false, isCustomPrice: true },
    ],
    ctaTitle: "VOS SYSTÈMES SONT-ILS",
    ctaAccent: "RÉELLEMENT SÉCURISÉS ?",
    ctaButton: "Planifier un Audit Cyber",
    reserve: "Sélectionner ce Pack",
  },
  en: {
    title: "Audit &",
    titleAccent: "Cybersecurity.",
    home: "Home",
    services: "Services",
    page: "Cybersecurity",
    expertise: "Offensive Security Expertise",
    heading: "Secure your assets",
    headingAccent: "Against all threats.",
    body:
      "Security is not an option—it is a foundation. Specializing in cyberdefense engineering, we conduct in-depth vulnerability audits, realistic penetration tests (pentesting), and design 'Secure by Design' software architectures. Protect your data and stay one step ahead of attackers.",
    quote:
      "Elite cybersecurity backed by rigorous cyberdefense engineering training to bulletproof your business.",
    features: [
      { title: "Penetration Testing (Pentesting)", desc: "Realistic cyberattack simulations to identify and patch system flaws before hackers do." },
      { title: "Code & OWASP Audits", desc: "Comprehensive source code reviews and OWASP Top 10 compliance audits for immune Web & APIs." },
      { title: "Architecture Hardening", desc: "Network security, subnet segmentation, least-privilege access rules, and container isolation." },
      { title: "API & Cloud Security", desc: "Implementation of robust authentication (OAuth2/JWT) and secure cloud hardening for AWS/GCP." },
      { title: "Compliance & GDPR", desc: "Assistance with ISO 27001, GDPR, and ANSSI cybersecurity standards alignment." },
      { title: "Incident Response", desc: "Deployment of proactive detection systems (SIEM) and emergency playbooks to mitigate attacks." },
    ],
    pricingLabel: "Cybersecurity Pricing",
    pricingTitle: "Our Cyber",
    pricingTitleAccent: "Audit Plans.",
    plans: [
      { title: "Flash Audit Pack", price: "500", desc: "Rapid attack surface evaluation.", features: ["Passive vulnerability assessment", "Scan of exposed ports & services", "Priority vulnerability report", "Remediation recommendations", "48h email support response"], popular: false },
      { title: "Full Pentest Pack", price: "1200", desc: "Deep penetration test.", features: ["Network and application pentest", "Secure exploitation of vulnerabilities", "Full OWASP audit (Web/API/Mobile)", "Elite detailed audit report", "1-month post-audit support & review"], popular: true },
      { title: "Custom Audit", price: "Quote", desc: "Global security strategy.", features: ["Cloud & DevOps architecture audit", "ISO 27001 / ANSSI compliance review", "Full secure source code review", "Continuous DevSecOps integration", "Dedicated 24/7 incident response support"], popular: false, isCustomPrice: true },
    ],
    ctaTitle: "ARE YOUR SYSTEMS",
    ctaAccent: "TRULY SECURE?",
    ctaButton: "Schedule a Cyber Audit",
    reserve: "Select this Pack",
  },
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return metadataByLocale[locale];
}

export default async function CybersecurityService() {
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
            <div className="lg:w-1/2 w-full h-[300px] md:h-[500px] relative">
              <div className="rounded-[2rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl w-full h-full relative">
                <Image 
                  src="/img/creation-site.jpg" 
                  alt="Audit & Cybersécurité" 
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
            </div>
            <div className="lg:w-1/2 order-1 lg:order-2">
              <h6 className="text-primary font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 md:mb-6 text-xs md:text-sm">{t.expertise}</h6>
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-6 md:mb-8 leading-tight md:leading-none tracking-tighter uppercase">{t.heading} <br /> <span className="gradient-text">{t.headingAccent}</span></h2>
              <p className="text-lg md:text-xl text-foreground/80 leading-relaxed mb-8 md:mb-10">{t.body}</p>
              <div className="bg-primary/5 p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border border-primary/10">
                <p className="font-bold text-primary italic text-sm md:text-base">&quot;{t.quote}&quot;</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            {features.map((f, i) => (
              <div key={i} className="bg-white p-8 md:p-10 rounded-[2rem] md:rounded-[3rem] border border-gray-100 shadow-xl hover:shadow-2xl transition-all group">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-gray-50 rounded-xl md:rounded-2xl flex items-center justify-center mb-6 md:mb-8 group-hover:bg-primary group-hover:text-white transition-all">
                  <i className="fa fa-shield-halved text-base md:text-xl"></i>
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 max-w-6xl mx-auto">
            {t.plans.map((plan, i) => (
              <div key={i} className={`bg-white p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] shadow-xl border ${plan.popular ? 'border-primary' : 'border-gray-100'} hover:-translate-y-4 transition-all duration-500 flex flex-col justify-between`}>
                <div>
                  <h4 className="text-xl md:text-2xl font-black uppercase mb-4 tracking-tighter">{plan.title}</h4>
                  <p className="text-xs md:text-sm text-foreground/60 mb-6 md:mb-8 font-bold">{plan.desc}</p>
                  <div className="flex items-baseline mb-8 md:mb-10">
                    {!("isCustomPrice" in plan && plan.isCustomPrice) && <span className="text-xl md:text-2xl font-black text-primary mr-1">$</span>}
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
                </div>
                <Link href={`/${locale}/booking`} className={`w-full py-4 md:py-5 rounded-xl md:rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-xs text-center inline-block transition-all ${plan.popular ? 'bg-primary text-white shadow-xl shadow-primary/30' : 'bg-black text-white hover:bg-primary'}`}>
                  {t.reserve}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
