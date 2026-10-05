import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import JsonLd, { getBreadcrumbSchema, getServiceSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Audit & Cybersécurité Professionnelle | Webworks & Consulting",
  description:
    "Cabinet d'audit cybersécurité et pentesting au Maroc et à l'international : audits OWASP, tests d'intrusion et sécurisation d'infrastructures cloud.",
  alternates: {
    canonical: "https://www.webworks-co.dev/cybersecurite",
  },
  openGraph: {
    title: "Audit & Cybersécurité | Webworks & Consulting",
    description:
      "Votre agence web spécialisée en service informatique de cybersécurité : tests d'intrusion et conformité applicative au Maroc et à l'international.",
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
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Audit & Cybersécurité | Webworks & Consulting",
    description:
      "Votre agence web et de service informatique pour sécuriser vos applications et systèmes au Maroc et ailleurs.",
    images: ["https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png"],
  },
};

const featuresList = [
  { title: "Test d'Intrusion (Pentesting)", desc: "Simulations réelles de cyberattaques pour identifier et corriger les failles avant les pirates." },
  { title: "Audit de Code & OWASP", desc: "Analyse complète du code source et conformité aux standards OWASP Top 10 pour des APIs et Web immunisés." },
  { title: "Durcissement d'Architecture", desc: "Sécurisation réseau, segmentation, politiques de moindres privilèges et isolation de conteneurs." },
  { title: "Sécurisation d'APIs & Cloud", desc: "Mise en place de passerelles d'authentification robuste (OAuth2/JWT) et sécurité des environnements AWS/GCP." },
  { title: "Conformité & RGPD", desc: "Accompagnement à l'alignement des normes ISO 27001, RGPD et règles de l'ANSSI pour la protection des données." },
  { title: "Réponse aux Incidents", desc: "Mise en place de systèmes de détection proactive (SIEM) et protocoles de crise pour contrer les attaques." },
];

const plansList = [
  { title: "Pack Audit Flash", price: "500", desc: "Évaluation rapide de la surface d'attaque.", features: ["Recherche passive de vulnérabilités", "Scan de ports & services exposés", "Rapport de failles prioritaires", "Recommandations de remédiation", "Support par e-mail sous 48h"], popular: false },
  { title: "Pack Pentest Complet", price: "1200", desc: "Test d'intrusion approfondi.", features: ["Pentest d'intrusion applicatif/réseau", "Exploitation sécurisée des failles", "Audit OWASP complet (Web/API/Mobile)", "Rapport d'audit d'élite détaillé", "Session de restitution & support (1 mois)"], popular: true },
  { title: "Audit Sur Mesure", price: "Sur Devis", desc: "Stratégie de sécurité globale.", features: ["Audit d'architecture Cloud & DevOps", "Analyse de conformité ISO 27001 / ANSSI", "Revue sécuritaire complète du code", "Accompagnement DevSecOps continu", "Support incident 24/7 dédié"], popular: false, isCustomPrice: true },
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
      <section className="py-20 md:py-28 bg-slate-50/80 digital-grid border-t border-slate-200/60">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 md:mb-20 max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs font-semibold mb-4">
              <span>{"//"} OFFRES_AUDIT_CYBER</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tighter uppercase text-slate-900">
              Nos Forfaits <br />
              <span className="gradient-text">D&apos;Audit Cyber.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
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
                    <span className="font-mono text-[10px] text-slate-400 font-bold">PACK_0{i+1}</span>
                    <span className="font-mono text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">VALIDÉ</span>
                  </div>

                  <h3 className="text-xl font-black uppercase mb-2 tracking-tight text-slate-900">{plan.title}</h3>
                  <p className="text-xs text-slate-500 mb-6 font-medium">{plan.desc}</p>

                  <div className="flex items-baseline mb-6 pb-6 border-b border-slate-100">
                    {!("isCustomPrice" in plan && plan.isCustomPrice) && (
                      <span className="text-xl font-black text-primary mr-1 font-mono">$</span>
                    )}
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
                  Sélectionner ce Pack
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
