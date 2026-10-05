import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import JsonLd, { getBreadcrumbSchema, getServiceSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Applications Mobiles | Webworks & Consulting",
  description:
    "Création d'applications mobiles iOS & Android (React Native, Flutter) au Maroc et à l'international. Solutions mobiles performantes, fluides et sécurisées.",
  alternates: {
    canonical: "https://www.webworks-co.dev/developpement-mobile",
  },
  openGraph: {
    title: "Applications Mobiles | Webworks & Consulting",
    description:
      "Votre agence web pour la création d'applications mobiles performantes. Un service informatique mobile d'élite au Maroc et à l'international.",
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
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Applications Mobiles | Webworks & Consulting",
    description:
      "Votre agence web pour votre service informatique mobile : applications iOS & Android avec React Native au Maroc et ailleurs.",
    images: ["https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png"],
  },
};

const featuresList = [
  { title: "iOS & Android", desc: "Développement natif ou hybride (React Native/Flutter) pour une présence totale." },
  { title: "Interface Intuitive", desc: "UX/UI design pensé pour la simplicité et l'engagement utilisateur." },
  { title: "Notifications Push", desc: "Gardez le contact avec vos utilisateurs en temps réel." },
  { title: "Mode Hors-ligne", desc: "Fonctionnalités accessibles même sans connexion internet." },
  { title: "Paiement Mobile", desc: "Intégration sécurisée des solutions de paiement locales et internationales." },
  { title: "Maintenance App", desc: "Surveillance constante et mises à jour pour les nouveaux OS." },
];

const plansList = [
  { title: "Pack MVP", price: "1000", desc: "Testez votre idée rapidement.", features: ["Plateforme unique (Android ou iOS)", "Fonctions de base", "Design UI standard", "Déploiement Store"], popular: false },
  { title: "Pack Premium", price: "1800", desc: "Une application complète.", features: ["Multi-plateforme (iOS & Android)", "Notifications Push", "Paiement in-app", "Maintenance 3 mois"], popular: true },
  { title: "Pack Enterprise", price: "Contact", desc: "Solution métier globale.", features: ["Synchronisation Backend", "Mode hors-ligne avancé", "Sécurité biométrique", "Support dédié"], popular: false },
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
    <div className="pt-40">
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />
      {/* Page Header */}
      <section className="bg-gray-50 py-16 md:py-24 mb-12 md:mb-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-4 md:mb-6">Applications <br /> <span className="gradient-text">Mobiles.</span></h1>
          <nav className="flex justify-center space-x-4 text-[10px] md:text-sm font-bold uppercase tracking-widest text-foreground/40">
            <Link href="/" className="hover:text-primary transition-colors">Accueil</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-primary transition-colors">Services</Link>
            <span>/</span>
            <span className="text-primary">Mobile</span>
          </nav>
        </div>
      </section>

      {/* Content Section */}
      <section className="pb-16 md:pb-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-12 md:gap-20 items-center mb-16 md:mb-32">
            <div className="lg:w-1/2 w-full h-[300px] md:h-[500px] relative order-2 lg:order-1">
              <div className="rounded-[2rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl w-full h-full relative">
                <Image 
                  src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=80" 
                  alt="Mobile Development" 
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
            <div className="lg:w-1/2 order-1 lg:order-2">
              <h6 className="text-primary font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 md:mb-6 text-xs md:text-sm">Expertise Mobile</h6>
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-6 md:mb-8 leading-tight md:leading-none tracking-tighter uppercase">Le monde dans <br /> <span className="gradient-text">La Poche.</span></h2>
              <p className="text-lg md:text-xl text-foreground/80 leading-relaxed mb-8 md:mb-10">
                L&apos;avenir est mobile. Nous créons des applications qui ne sont pas seulement téléchargées, mais utilisées quotidiennement. De la conception ergonomique au déploiement sur les stores, nous vous accompagnons pour offrir une expérience fluide et performante à vos clients, directement sur leur smartphone.
              </p>
              <div className="grid grid-cols-2 gap-4 md:gap-6">
                {[
                  { title: "iOS", label: "Optimisé Apple" },
                  { title: "Android", label: "Portée Maximale" },
                ].map((card) => (
                  <div key={card.title} className="bg-gray-50 p-4 md:p-6 rounded-2xl md:rounded-3xl">
                    <div className="text-primary font-black text-2xl md:text-3xl mb-1 md:mb-2">{card.title}</div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-foreground/40">{card.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            {featuresList.map((f, i) => (
              <div key={i} className="bg-white p-8 md:p-10 rounded-[2rem] md:rounded-[3rem] border border-gray-100 shadow-xl hover:shadow-2xl transition-all group">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-gray-50 rounded-xl md:rounded-2xl flex items-center justify-center mb-6 md:mb-8 group-hover:bg-primary group-hover:text-white transition-all">
                  <i className="fa fa-mobile-alt text-base md:text-xl"></i>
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
            <h6 className="text-primary font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 text-xs md:text-sm">Tarification Mobile</h6>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black leading-tight md:leading-none tracking-tighter uppercase">Nos Solutions <br /> <span className="gradient-text">Apps Mobiles.</span></h2>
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
                  Lancer mon App
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 md:py-32 bg-primary text-white relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-6xl font-black mb-8 md:mb-10 uppercase tracking-tighter leading-tight md:leading-none">PRÊT À LANCER <br /> VOTRE APP ?</h2>
          <Link href="/reservation" className="bg-black text-white px-8 md:px-12 py-5 md:py-6 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-transform inline-block shadow-2xl text-xs md:text-base">
            Commencer mon projet mobile
          </Link>
        </div>
      </section>
    </div>
  );
}
