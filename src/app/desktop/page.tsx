import Link from "next/link";

export default function DesktopService() {
  const features = [
    { title: "Windows & Mac", desc: "Applications natives optimisées pour les systèmes d'exploitation de bureau." },
    { title: "Logiciels de Gestion", desc: "CRM, ERP et outils de gestion de stocks sur mesure." },
    { title: "Performance Locale", desc: "Puissance de calcul maximale sans dépendance totale au cloud." },
    { title: "Intégration Matérielle", desc: "Contrôle direct des périphériques (imprimantes, scanners, etc.)." },
    { title: "Sécurité Hors-ligne", desc: "Possibilité de fonctionner en réseau local fermé pour une confidentialité totale." },
    { title: "Interfaces Riches", desc: "UIs complexes et réactives adaptées aux flux de travail intensifs." }
  ];

  return (
    <div className="pt-40">
      {/* Page Header */}
      <section className="bg-gray-50 py-24 mb-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">Logiciels <br /> <span className="gradient-text">Desktop.</span></h1>
          <nav className="flex justify-center space-x-4 text-sm font-bold uppercase tracking-widest text-foreground/40">
            <Link href="/" className="hover:text-primary transition-colors">Accueil</Link>
            <span>/</span>
            <Link href="/service" className="hover:text-primary transition-colors">Services</Link>
            <span>/</span>
            <span className="text-primary">Desktop</span>
          </nav>
        </div>
      </section>

      {/* Content Section */}
      <section className="pb-32">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20 items-center mb-32">
            <div className="lg:w-1/2">
              <h6 className="text-primary font-black uppercase tracking-[0.3em] mb-6">Expertise Logicielle</h6>
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-none tracking-tighter uppercase">Puissance & <br /> <span className="gradient-text">Stabilité.</span></h2>
              <p className="text-xl text-foreground/80 leading-relaxed mb-10">
                Certains besoins métiers exigent la puissance et la robustesse des applications de bureau. Nous développons des logiciels sur mesure pour Windows, macOS et Linux qui s&apos;intègrent parfaitement à votre infrastructure matérielle. Idéal pour la gestion de données massive, le contrôle de processus ou les outils de production spécialisés.
              </p>
              <div className="space-y-6">
                <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                  <h4 className="font-black mb-2 uppercase tracking-tight">Outils Métiers Personnalisés</h4>
                  <p className="text-sm text-foreground/60">Conçus spécifiquement pour vos processus internes.</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="rounded-[3.5rem] overflow-hidden shadow-2xl">
                <img src="/img/desktop.jpg" alt="Desktop Development" className="w-full" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {features.map((f, i) => (
              <div key={i} className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-xl hover:shadow-2xl transition-all group">
                <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-all">
                  <i className="fa fa-desktop text-xl"></i>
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
            <h6 className="text-primary font-black uppercase tracking-[0.3em] mb-4">Tarification Desktop</h6>
            <h2 className="text-4xl md:text-6xl font-black leading-none tracking-tighter uppercase">Nos Solutions <br /> <span className="gradient-text">Logiciels.</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">
            {[
              { title: "Pack Standard", price: "800", desc: "Logiciel de gestion basique.", features: ["Gestion de stock", "Interface Windows", "Base de données locale", "Support 2 mois"] },
              { title: "Pack Pro Suite", price: "1500", desc: "Logiciel métier complet.", features: ["Multi-utilisateurs", "Réseau local/Cloud", "Statistiques avancées", "Support 6 mois"], popular: true }
            ].map((plan, i) => (
              <div key={i} className={`bg-white p-12 rounded-[3.5rem] shadow-xl border ${plan.popular ? 'border-primary' : 'border-gray-100'} hover:-translate-y-4 transition-all duration-500`}>
                <h4 className="text-2xl font-black uppercase mb-4 tracking-tighter">{plan.title}</h4>
                <p className="text-sm text-foreground/60 mb-8 font-bold">{plan.desc}</p>
                <div className="flex items-baseline mb-10">
                  <span className="text-2xl font-black text-primary mr-1">$</span>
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
                  Commander
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-32 bg-black text-white relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-10 uppercase tracking-tighter leading-none">BESOIN D&apos;UN LOGICIEL <br /> <span className="text-primary">SUR MESURE ?</span></h2>
          <Link href="/booking" className="bg-primary text-white px-12 py-6 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-transform inline-block shadow-2xl shadow-primary/30">
            Étudier mon projet Desktop
          </Link>
        </div>
      </section>
    </div>
  );
}
