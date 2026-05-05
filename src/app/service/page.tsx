import Link from "next/link";

export default function Service() {
  const services = [
    { title: "Développement Web", icon: "code", href: "/web", desc: "Applications web sur mesure et performantes." },
    { title: "Applications Mobiles", icon: "mobile-alt", href: "/mobile", desc: "Apps iOS & Android natives et hybrides." },
    { title: "Logiciels Desktop", icon: "desktop", href: "/desktop", desc: "Logiciels de bureau Windows & macOS." },
    { title: "Installation de logiciel", icon: "cog", href: "/logiciel", desc: "Installation de logiciels professionnels." },
  ];

  return (
    <div className="pt-40">
      {/* 1. Page Header */}
      <section className="bg-gray-50 py-24 mb-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">Nos <br /> <span className="gradient-text">Services.</span></h1>
          <nav className="flex justify-center space-x-4 text-sm font-bold uppercase tracking-widest text-foreground/40">
            <Link href="/" className="hover:text-primary transition-colors">Accueil</Link>
            <span>/</span>
            <span className="text-primary">Services</span>
          </nav>
        </div>
      </section>

      {/* 2. Service Grid */}
      <section className="pb-32">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service, idx) => (
              <div key={idx} className="group bg-white p-12 rounded-[3.5rem] shadow-xl hover:shadow-2xl transition-all border border-gray-100 hover:-translate-y-2">
                <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-primary group-hover:text-white transition-all">
                  <i className={`fa fa-${service.icon} text-2xl`}></i>
                </div>
                <h3 className="text-3xl font-black mb-4 uppercase tracking-tighter">{service.title}</h3>
                <p className="text-foreground/80 mb-10 leading-relaxed text-lg">{service.desc}</p>
                <Link href={service.href} className="text-primary font-black uppercase tracking-widest text-xs inline-flex items-center group-hover:translate-x-2 transition-transform">
                  En savoir plus <i className="fa fa-arrow-right ml-2"></i>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Booking CTA */}
      <section className="py-32 bg-black text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-10 uppercase tracking-tighter leading-none">PRÊT À LANCER <br /> <span className="text-primary">VOTRE PROJET ?</span></h2>
          <Link href="/booking" className="bg-primary text-white px-12 py-6 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-transform inline-block shadow-2xl shadow-primary/30">
            Réserver Maintenant
          </Link>
        </div>
      </section>
    </div>
  );
}
