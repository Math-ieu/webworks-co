import Link from "next/link";

export default function WebService() {
  const features = [
    { title: "Design Responsive", desc: "Adaptation parfaite sur tous les écrans (mobile, tablette, desktop)." },
    { title: "Performance & Vitesse", desc: "Optimisation du temps de chargement pour une expérience fluide." },
    { title: "SEO Optimisé", desc: "Structure pensée pour un meilleur référencement sur Google." },
    { title: "Sécurité Maximale", desc: "Protection contre les cyberattaques et certificats SSL inclus." },
    { title: "E-commerce & SaaS", desc: "Boutiques en ligne et applications métiers complexes." },
    { title: "Support Continu", desc: "Maintenance et mises à jour régulières de votre plateforme." }
  ];

  return (
    <div className="pt-40">
      {/* Page Header */}
      <section className="bg-gray-50 py-24 mb-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">Développement <br /> <span className="gradient-text">Web.</span></h1>
          <nav className="flex justify-center space-x-4 text-sm font-bold uppercase tracking-widest text-foreground/40">
            <Link href="/" className="hover:text-primary transition-colors">Accueil</Link>
            <span>/</span>
            <Link href="/service" className="hover:text-primary transition-colors">Services</Link>
            <span>/</span>
            <span className="text-primary">Web</span>
          </nav>
        </div>
      </section>

      {/* Content Section */}
      <section className="pb-32">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20 items-center mb-32">
            <div className="lg:w-1/2">
              <h6 className="text-primary font-black uppercase tracking-[0.3em] mb-6">Expertise Web</h6>
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-none tracking-tighter uppercase">Des sites qui <br /> <span className="gradient-text">Convertissent.</span></h2>
              <p className="text-xl text-foreground/80 leading-relaxed mb-10">
                Chez Webworks & Co, nous ne nous contentons pas de créer des sites web. Nous concevons des outils de croissance. Que vous ayez besoin d&apos;un site vitrine élégant, d&apos;une boutique e-commerce robuste ou d&apos;une application SaaS complexe, notre équipe utilise les dernières technologies (Next.js, React, Node.js) pour garantir excellence et performance.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                    <i className="fa fa-layer-group"></i>
                  </div>
                  <span className="font-black uppercase tracking-widest text-sm">Architecture Moderne</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                    <i className="fa fa-rocket"></i>
                  </div>
                  <span className="font-black uppercase tracking-widest text-sm">Vitesse de Chargement Ultra-rapide</span>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="rounded-[3.5rem] overflow-hidden shadow-2xl">
                <img src="/img/dev_web_mobile.jpg" alt="Web Development" className="w-full" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {features.map((f, i) => (
              <div key={i} className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-xl hover:shadow-2xl transition-all group">
                <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-all">
                  <i className="fa fa-check text-xl"></i>
                </div>
                <h3 className="text-2xl font-black mb-4 uppercase tracking-tighter">{f.title}</h3>
                <p className="text-foreground/80 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-32 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <h6 className="text-primary font-black uppercase tracking-[0.3em] mb-4">Tarification Web</h6>
            <h2 className="text-4xl md:text-6xl font-black leading-none tracking-tighter uppercase">Nos Formules <br /> <span className="gradient-text">Sur Mesure.</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: "Pack Vitrine", price: "500", desc: "Idéal pour présenter votre activité.", features: ["Jusqu'à 5 pages", "Design Responsive", "Formulaire de contact", "SEO Google Basique"] },
              { title: "Pack E-commerce", price: "1200", desc: "Vendez vos produits en ligne.", features: ["Boutique complète", "Gestion des stocks", "Paiement sécurisé", "Formation admin"], popular: true },
              { title: "Sur Mesure", price: "Contact", desc: "Applications métiers complexes.", features: ["Architecture SaaS", "API & Intégrations", "Sécurité avancée", "Accompagnement dédié"] }
            ].map((plan, i) => (
              <div key={i} className={`bg-white p-12 rounded-[3.5rem] shadow-xl border ${plan.popular ? 'border-primary' : 'border-gray-100'} hover:-translate-y-4 transition-all duration-500`}>
                <h4 className="text-2xl font-black uppercase mb-4 tracking-tighter">{plan.title}</h4>
                <p className="text-sm text-foreground/60 mb-8 font-bold">{plan.desc}</p>
                <div className="flex items-baseline mb-10">
                  {plan.price !== "Contact" && <span className="text-2xl font-black text-primary mr-1">$</span>}
                  <span className="text-4xl font-black text-primary">{plan.price}</span>
                </div>
                <ul className="space-y-4 mb-12">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center space-x-4 text-sm font-bold text-foreground/70">
                      <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center text-primary text-[10px]"><i className="fa fa-check"></i></div>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/booking" className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest text-xs text-center inline-block transition-all ${plan.popular ? 'bg-primary text-white shadow-xl shadow-primary/30' : 'bg-black text-white hover:bg-primary'}`}>
                  Démarrer le projet
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-32 bg-black text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-10 uppercase tracking-tighter leading-none">PRÊT À CRÉER <br /> <span className="text-primary">VOTRE SITE ?</span></h2>
          <Link href="/booking" className="bg-primary text-white px-12 py-6 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-transform inline-block shadow-2xl shadow-primary/30">
            Demander un Devis Gratuit
          </Link>
        </div>
      </section>
    </div>
  );
}
