import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import JsonLd, { getBreadcrumbSchema, getServiceSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Développement Web | Webworks & Consulting",
  description:
    "Création de sites vitrines, e-commerce et applications SaaS sur mesure avec Next.js. Agence web experte à Casablanca (Maroc) et à l'international.",
  alternates: {
    canonical: "https://www.webworks-co.dev/developpement-web",
  },
  openGraph: {
    title: "Développement Web | Webworks & Consulting",
    description:
      "Des applications et sites web conçus sur mesure par notre agence web pour propulser votre activité au Maroc et dans le monde.",
    url: "https://www.webworks-co.dev/developpement-web",
    siteName: "Webworks & Consulting",
    images: [
      {
        url: "https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png",
        width: 1024,
        height: 1024,
        alt: "Développement Web - Webworks & Consulting",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Développement Web | Webworks & Consulting",
    description:
      "Votre agence web de premier plan pour votre service informatique : développement web et SaaS au Maroc et à l'international.",
    images: ["https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png"],
  },
};

const featuresList = [
  { title: "Design Responsive", desc: "Adaptation parfaite sur tous les écrans (mobile, tablette, desktop)." },
  { title: "Performance & Vitesse", desc: "Optimisation du temps de chargement pour une expérience fluide." },
  { title: "SEO Optimisé", desc: "Structure pensée pour un meilleur référencement sur Google." },
  { title: "Sécurité Maximale", desc: "Protection contre les cyberattaques et certificats SSL inclus." },
  { title: "E-commerce & SaaS", desc: "Boutiques en ligne et applications métiers complexes." },
  { title: "Support Continu", desc: "Maintenance et mises à jour régulières de votre plateforme." },
];

const plansList = [
  { title: "Pack Vitrine", price: "500", desc: "Idéal pour présenter votre activité.", features: ["Jusqu'à 5 pages", "Design Responsive", "Formulaire de contact", "SEO Google Basique"], popular: false },
  { title: "Pack E-commerce", price: "1200", desc: "Vendez vos produits en ligne.", features: ["Boutique complète", "Gestion des stocks", "Paiement sécurisé", "Formation admin"], popular: true },
  { title: "Sur Mesure", price: "Contact", desc: "Applications métiers complexes.", features: ["Architecture SaaS", "API & Intégrations", "Sécurité avancée", "Accompagnement dédié"], popular: false },
];

export default function WebService() {
  const serviceSchema = getServiceSchema({
    name: "Développement Web & Applications SaaS",
    description:
      "Création de sites vitrines, e-commerce et applications SaaS sur mesure avec Next.js et React au Maroc et à l'international.",
    url: "https://www.webworks-co.dev/developpement-web",
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Accueil", url: "https://www.webworks-co.dev" },
    { name: "Services", url: "https://www.webworks-co.dev/services" },
    { name: "Développement Web", url: "https://www.webworks-co.dev/developpement-web" },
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
            <span>{"//"} SERVICE_01 • ARCHITECTURE_FULLSTACK</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 text-white">
            Développement <span className="gradient-text">Web.</span>
          </h1>

          <nav className="flex justify-center items-center space-x-3 text-xs font-mono uppercase tracking-widest text-white/50">
            <Link href="/" className="hover:text-primary transition-colors">root</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-primary transition-colors">services</Link>
            <span>/</span>
            <span className="text-primary font-bold">developpement-web</span>
          </nav>
        </div>
      </section>

      {/* Content Section */}
      <section className="pb-16 md:pb-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-12 md:gap-16 items-center mb-16 md:mb-24">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs font-semibold mb-4">
                <span>{"//"} PERFORMANCE_&amp;_CONVERSION</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 leading-tight tracking-tighter text-slate-900 uppercase">
                Des plateformes web qui <br />
                <span className="gradient-text">Convertissent.</span>
              </h2>
              <p className="text-base md:text-lg text-slate-600 leading-relaxed mb-8">
                Chez Webworks &amp; Co, nous ne concevons pas de simples pages vitrines. Nous bâtissons de véritables leviers de croissance. Que vous ayez besoin d&apos;une vitrine d&apos;élite, d&apos;un e-commerce scalable ou d&apos;une application SaaS complexe, notre équipe exploite les technologies les plus modernes (Next.js, React, Node.js, TypeScript) pour garantir des performances optimales et un SEO d&apos;exception.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: "Architecture Scalable & Next.js", icon: "layer-group" },
                  { label: "Performance CWV & Vitesse Maximale", icon: "bolt" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center space-x-3.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200/60">
                    <div className="w-10 h-10 bg-primary/10 border border-primary/20 rounded-lg flex items-center justify-center text-primary shrink-0">
                      <i className={`fa fa-${item.icon} text-sm`}></i>
                    </div>
                    <span className="font-bold text-xs uppercase tracking-wider text-slate-800">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:w-1/2 w-full h-[320px] md:h-[460px] relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl w-full h-full relative border border-slate-200">
                <Image 
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80" 
                  alt="Web Development" 
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-slate-950/85 backdrop-blur-md border border-white/10 font-mono text-[10px] text-white/80">
                  <span>STACK: NEXT.JS 16 • REACT 19 • TYPESCRIPT</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {featuresList.map((f, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-md hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
                <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-700 mb-6 group-hover:bg-primary group-hover:text-white transition-all shadow-xs">
                  <i className="fa fa-code text-base"></i>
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
              <span>{"//"} FORFAITS_WEB</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tighter uppercase text-slate-900">
              Nos Formules <br />
              <span className="gradient-text">Sur Mesure.</span>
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
                    <span className="font-mono text-[10px] text-slate-400 font-bold">FORMULE_0{i+1}</span>
                    <span className="font-mono text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">CLEF EN MAIN</span>
                  </div>

                  <h3 className="text-xl font-black uppercase mb-2 tracking-tight text-slate-900">{plan.title}</h3>
                  <p className="text-xs text-slate-500 mb-6 font-medium">{plan.desc}</p>

                  <div className="flex items-baseline mb-6 pb-6 border-b border-slate-100">
                    {plan.price !== "Contact" && (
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
                  Démarrer le projet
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
            <span>● CONCEPTION_WEB_SUR_MESURE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 uppercase tracking-tighter leading-tight">
            PRÊT À CRÉER <br />
            <span className="text-primary">VOTRE SITE ?</span>
          </h2>
          <p className="text-white/70 text-base md:text-lg mb-8 leading-relaxed max-w-xl mx-auto">
            Discutez de votre projet web avec nos ingénieurs et recevez un chiffrage technique détaillé sous 24h.
          </p>
          <Link 
            href="/reservation" 
            className="bg-primary hover:bg-primary-dark text-white px-8 md:px-10 py-4 rounded-full font-black uppercase tracking-widest transition-all shadow-xl shadow-primary/30 text-xs md:text-sm inline-flex items-center space-x-2"
          >
            <span>Demander un Devis Gratuit</span>
            <i className="fa fa-arrow-right text-xs" aria-hidden="true"></i>
          </Link>
        </div>
      </section>
    </div>
  );
}
