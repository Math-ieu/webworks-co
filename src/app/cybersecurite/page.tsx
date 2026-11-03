import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import JsonLd, { getBreadcrumbSchema, getServiceSchema, getFAQSchema } from "@/components/JsonLd";
import PricingSection from "@/components/PricingSection";
import FaqSection from "@/components/FaqSection";
import { cyberPlans } from "@/data/pricing";
import { cyberFaqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Audit & Cybersécurité au Maroc & International | Webworks & Co",
  description:
    "Cabinet d'audit cybersécurité, tests d'intrusion (pentest) et conformité DGSSI / CNDP (Loi 09-08) & OWASP / ISO 27001 à Casablanca, au Maroc et à l'international.",
  alternates: {
    canonical: "https://www.webworks-co.dev/cybersecurite",
    languages: {
      "fr-MA": "https://www.webworks-co.dev/cybersecurite",
      "fr-FR": "https://www.webworks-co.dev/cybersecurite",
      "x-default": "https://www.webworks-co.dev/cybersecurite",
    },
  },
  openGraph: {
    title: "Audit & Cybersécurité au Maroc & International | Webworks & Co",
    description:
      "Votre agence d'élite en cybersécurité : tests d'intrusion, audits de conformité DGSSI/CNDP et OWASP au Maroc et à l'international.",
    url: "https://www.webworks-co.dev/cybersecurite",
    siteName: "Webworks & Consulting",
    images: [
      {
        url: "https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png",
        width: 1024,
        height: 1024,
        alt: "Audit & Cybersécurité - Webworks & Consulting",
      },
    ],
    locale: "fr_MA",
    alternateLocale: ["fr_FR", "en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Audit & Cybersécurité au Maroc & International | Webworks & Co",
    description:
      "Votre cabinet d'audit et cybersécurité pour protéger vos applications et systèmes au Maroc et dans le monde.",
    images: ["https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png"],
  },
};

const featuresList = [
  { title: "Test d'Intrusion (Pentesting)", desc: "Simulations réelles de cyberattaques pour identifier et corriger les failles avant les pirates." },
  { title: "Audit de Code & OWASP", desc: "Analyse complète du code source et conformité aux standards OWASP Top 10 pour des APIs et Web immunisés." },
  { title: "Durcissement d'Architecture", desc: "Sécurisation réseau, segmentation, politiques de moindres privilèges et isolation de conteneurs." },
  { title: "Sécurisation d'APIs & Cloud", desc: "Mise en place de passerelles d'authentification robuste (OAuth2/JWT) et sécurité des environnements AWS/GCP." },
  { title: "Conformité CNDP, DGSSI & ISO 27001", desc: "Alignement sur les normes marocaines (Loi 09-08 / CNDP, référentiels DGSSI) et standards mondiaux (ISO 27001, RGPD, OWASP)." },
  { title: "Réponse aux Incidents", desc: "Mise en place de systèmes de détection proactive (SIEM) et protocoles de crise pour contrer les attaques." },
];



export default function CybersecurityService() {
  const serviceSchema = getServiceSchema({
    name: "Audit & Cybersécurité Professionnelle",
    description:
      "Tests d'intrusion (Pentesting), audits de sécurité OWASP Top 10 et sécurisation d'infrastructures cloud au Maroc et à l'international.",
    url: "https://www.webworks-co.dev/cybersecurite",
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Accueil", url: "https://www.webworks-co.dev" },
    { name: "Services", url: "https://www.webworks-co.dev/services" },
    { name: "Cybersécurité", url: "https://www.webworks-co.dev/cybersecurite" },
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
            <span>{"//"} SERVICE_04 • CYBER_DEFENSE</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 text-white">
            Audit &amp; <span className="gradient-text">Cybersécurité.</span>
          </h1>

          <nav className="flex justify-center items-center space-x-3 text-xs font-mono uppercase tracking-widest text-white/50">
            <Link href="/" className="hover:text-primary transition-colors">root</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-primary transition-colors">services</Link>
            <span>/</span>
            <span className="text-primary font-bold">cybersecurite</span>
          </nav>
        </div>
      </section>

      {/* Content Section */}
      <section className="pb-16 md:pb-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-12 md:gap-16 items-center mb-16 md:mb-24">
            <div className="lg:w-1/2 w-full h-[320px] md:h-[460px] relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl w-full h-full relative border border-slate-200">
                <Image 
                  src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1000&q=80" 
                  alt="Audit & Cybersécurité" 
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-slate-950/85 backdrop-blur-md border border-white/10 font-mono text-[10px] text-white/80">
                  <span>AUDIT_NODE: CASABLANCA_LAB // PENTEST_ACTIVE</span>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs font-semibold mb-4">
                <span>{"//"} EXPERTISE_OFFENSIVE_&amp;_DÉFENSIVE</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 leading-tight tracking-tighter text-slate-900 uppercase">
                Sécurisez vos actifs <br />
                <span className="gradient-text">Contre toutes les menaces.</span>
              </h2>
              <p className="text-base md:text-lg text-slate-600 leading-relaxed mb-8">
                La sécurité n&apos;est pas une option, c&apos;est une fondation. Spécialisés en ingénierie de cyberdéfense, nous menons des audits de vulnérabilités approfondis, des tests d&apos;intrusion (pentesting) réalistes, et concevons des architectures logicielles &ldquo;Secure by Design&rdquo;. Protégez vos données et devancez les attaquants.
              </p>
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/80">
                <p className="font-bold text-slate-800 italic text-sm leading-relaxed">
                  &ldquo;L&apos;élite de la cybersécurité issue d&apos;ingénieurs diplômés d&apos;État et certifiés Cisco CyberOps pour blinder votre entreprise et vos données critiques.&rdquo;
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {featuresList.map((f, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-md hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
                <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-700 mb-6 group-hover:bg-primary group-hover:text-white transition-all shadow-xs">
                  <i className="fa fa-shield-halved text-base"></i>
                </div>
                <h3 className="text-xl font-black mb-3 uppercase tracking-tight text-slate-900 group-hover:text-primary transition-colors">
                  {f.title}
                </h3>
                <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <PricingSection
        tag="// OFFRES_AUDIT_CYBER"
        title="Nos Forfaits"
        highlight="D'Audit Cyber."
        description="Audits offensifs, pentests et conformité DGSSI / CNDP / ISO 27001 avec tarification claire multi-devises."
        plans={cyberPlans}
      />

      {/* FAQ Section */}
      <JsonLd data={getFAQSchema(cyberFaqs)} />
      <FaqSection 
        badge="// FAQ_SERVICE" 
        title="Questions Fréquentes" 
        highlight="Audit & Cybersécurité."
        description="Méthodologies d'intrusion OWASP, conformité réglementaire marocaine (DGSSI / CNDP), livrables et engagement de confidentialité NDA."
        faqs={cyberFaqs} 
      />

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-[#070b14] text-white relative overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 digital-dots-dark opacity-30 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary font-mono text-xs font-semibold mb-6">
            <span>● PROTOCOLE_SÉCURITÉ</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 uppercase tracking-tighter leading-tight">
            VOS SYSTÈMES SONT-ILS <br />
            <span className="text-primary">RÉELLEMENT SÉCURISÉS ?</span>
          </h2>
          <p className="text-white/70 text-base md:text-lg mb-8 leading-relaxed max-w-xl mx-auto">
            Planifiez un audit préventif avec nos ingénieurs certifiés et éliminez toute vulnérabilité avant son exploitation.
          </p>
          <Link 
            href="/reservation" 
            className="bg-primary hover:bg-primary-dark text-white px-8 md:px-10 py-4 rounded-full font-black uppercase tracking-widest transition-all shadow-xl shadow-primary/30 text-xs md:text-sm inline-flex items-center space-x-2"
          >
            <span>Planifier un Audit Cyber</span>
            <i className="fa fa-arrow-right text-xs" aria-hidden="true"></i>
          </Link>
        </div>
      </section>
    </div>
  );
}
