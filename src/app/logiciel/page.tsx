import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Installation Logicielle | Webworks & Consulting",
  description: "Support technique, installation de suites logicielles professionnelles et optimisation système.",
  openGraph: {
    title: "Installation Logicielle | Webworks & Consulting",
    description: "Un système informatique prêt à l'emploi et sécurisé.",
    url: 'https://webworks-co.dev/logiciel',
    siteName: 'Webworks & Consulting',
    images: [{ url: '/img/favicon_io/favicon-w-white.png', width: 1024, height: 1024, alt: 'Installation Logicielle - Webworks & Consulting' }],
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Installation Logicielle | Webworks & Consulting",
    description: "Support technique et installation de suites logicielles professionnelles.",
    images: ['/img/favicon_io/favicon-w-white.png'],
  },
};

export default function LogicielService() {
  const features = [
    { title: "Installation & Setup", desc: "Configuration complète de vos suites logicielles professionnelles." },
    { title: "Optimisation Système", desc: "Nettoyage et accélération de vos machines pour un travail fluide." },
    { title: "Nettoyage Virus", desc: "Éradication des malwares et protection de vos données sensibles." },
    { title: "Récupération Données", desc: "Tentative de restauration de fichiers perdus ou supprimés." },
    { title: "Conseil Logiciel", desc: "Aide au choix des meilleurs outils pour votre activité." },
    { title: "Support à Distance", desc: "Dépannage rapide via prise de main à distance sécurisée." }
  ];

  return (
    <div className="pt-40">
      {/* Page Header */}
      <section className="bg-gray-50 py-16 md:py-24 mb-12 md:mb-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-4 md:mb-6">Installation <br /> <span className="gradient-text">De Logiciel.</span></h1>
          <nav className="flex justify-center space-x-4 text-[10px] md:text-sm font-bold uppercase tracking-widest text-foreground/40">
            <Link href="/" className="hover:text-primary transition-colors">Accueil</Link>
            <span>/</span>
            <Link href="/service" className="hover:text-primary transition-colors">Services</Link>
            <span>/</span>
            <span className="text-primary">Logiciel</span>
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
                  src="/img/service-1.jpg" 
                  alt="Software Installation" 
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
            <div className="lg:w-1/2 order-1 lg:order-2">
              <h6 className="text-primary font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 md:mb-6 text-xs md:text-sm">Support Technique</h6>
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-6 md:mb-8 leading-tight md:leading-none tracking-tighter uppercase">Un système <br /> <span className="gradient-text">Prêt à l&apos;emploi.</span></h2>
              <p className="text-lg md:text-xl text-foreground/80 leading-relaxed mb-8 md:mb-10">
                Ne perdez plus de temps avec les problèmes d&apos;installation ou les bugs système. Nous nous occupons de tout : de l&apos;installation de vos outils de production (Adobe, Office, logiciels CAO) à l&apos;optimisation globale de vos ordinateurs. Travaillez sereinement avec des outils parfaitement configurés.
              </p>
              <div className="bg-primary/5 p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border border-primary/10">
                <p className="font-bold text-primary italic text-sm md:text-base">&quot;La tranquillité d&apos;esprit numérique pour vous concentrer sur l&apos;essentiel : votre métier.&quot;</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            {features.map((f, i) => (
              <div key={i} className="bg-white p-8 md:p-10 rounded-[2rem] md:rounded-[3rem] border border-gray-100 shadow-xl hover:shadow-2xl transition-all group">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-gray-50 rounded-xl md:rounded-2xl flex items-center justify-center mb-6 md:mb-8 group-hover:bg-primary group-hover:text-white transition-all">
                  <i className="fa fa-cog text-base md:text-xl"></i>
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
            <h6 className="text-primary font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 text-xs md:text-sm">Tarification Support</h6>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black leading-tight md:leading-none tracking-tighter uppercase">Nos Forfaits <br /> <span className="gradient-text">Maintenance.</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 max-w-4xl mx-auto">
            {[
              { title: "Intervention Unique", price: "20", desc: "Dépannage rapide ponctuel.", features: ["Installation de 3 logiciels", "Nettoyage Virus", "Optimisation système", "Garantie 48h"] },
              { title: "Pack Sérénité", price: "50", desc: "Check-up complet mensuel.", features: ["Maintenance préventive", "Mises à jour sécurité", "Support prioritaire", "Sauvegarde de données"], popular: true }
            ].map((plan, i) => (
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
                <Link href="/booking" className={`w-full py-4 md:py-5 rounded-xl md:rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-xs text-center inline-block transition-all ${plan.popular ? 'bg-primary text-white shadow-xl shadow-primary/30' : 'bg-black text-white hover:bg-primary'}`}>
                  Réserver l&apos;intervention
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 md:py-32 bg-black text-white relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-6xl font-black mb-8 md:mb-10 uppercase tracking-tighter leading-tight md:leading-none">VOTRE PC EST <br /> <span className="text-primary">LENT ?</span></h2>
          <Link href="/booking" className="bg-primary text-white px-8 md:px-12 py-5 md:py-6 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-transform inline-block shadow-2xl shadow-primary/30 text-xs md:text-base">
            Prendre un RDV Maintenance
          </Link>
        </div>
      </section>
    </div>
  );
}
