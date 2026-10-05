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
    <div className="pt-40">
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />
      {/* Page Header */}
      <section className="bg-gray-50 py-16 md:py-24 mb-12 md:mb-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-4 md:mb-6">Développement <br /> <span className="gradient-text">Web.</span></h1>
          <nav className="flex justify-center space-x-4 text-[10px] md:text-sm font-bold uppercase tracking-widest text-foreground/40">
            <Link href="/" className="hover:text-primary transition-colors">Accueil</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-primary transition-colors">Services</Link>
            <span>/</span>
            <span className="text-primary">Web</span>
          </nav>
        </div>
      </section>

      {/* Content Section */}
      <section className="pb-16 md:pb-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-12 md:gap-20 items-center mb-16 md:mb-32">
            <div className="lg:w-1/2">
              <h6 className="text-primary font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 md:mb-6 text-xs md:text-sm">Expertise Web</h6>
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-6 md:mb-8 leading-tight md:leading-none tracking-tighter uppercase">Des sites qui <br /> <span className="gradient-text">Convertissent.</span></h2>
              <p className="text-lg md:text-xl text-foreground/80 leading-relaxed mb-8 md:mb-10">
                Chez Webworks &amp; Co, nous ne nous contentons pas de créer des sites web. Nous concevons des outils de croissance. Que vous ayez besoin d&apos;un site vitrine élégant, d&apos;une boutique e-commerce robuste ou d&apos;une application SaaS complexe, notre équipe utilise les dernières technologies (Next.js, React, Node.js) pour garantir excellence et performance.
              </p>
              <div className="space-y-4">
                {[
                  { label: "Architecture Moderne", icon: "layer-group" },
                  { label: "Vitesse de Chargement Ultra-rapide", icon: "rocket" },
                ].map((item) => (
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
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80" 
                  alt="Web Development" 
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            {featuresList.map((f, i) => (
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
            <h6 className="text-primary font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 text-xs md:text-sm">Tarification Web</h6>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black leading-tight md:leading-none tracking-tighter uppercase">Nos Formules <br /> <span className="gradient-text">Sur Mesure.</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {plansList.map((plan, i) => (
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
                <Link href="/reservation" className={`w-full py-4 md:py-5 rounded-xl md:rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-xs text-center inline-block transition-all ${plan.popular ? 'bg-primary text-white shadow-xl shadow-primary/30' : 'bg-black text-white hover:bg-primary'}`}>
                  Démarrer le projet
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-32 bg-black text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-6xl font-black mb-8 md:mb-10 uppercase tracking-tighter leading-tight md:leading-none">PRÊT À CRÉER <br /> <span className="text-primary">VOTRE SITE ?</span></h2>
          <Link href="/reservation" className="bg-primary text-white px-8 md:px-12 py-5 md:py-6 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-transform inline-block shadow-2xl shadow-primary/30 text-xs md:text-base">
            Demander un Devis Gratuit
          </Link>
        </div>
      </section>
    </div>
  );
}
