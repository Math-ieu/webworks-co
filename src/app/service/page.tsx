import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Nos Services | Webworks & Consulting",
  description: "Découvrez nos solutions digitales : Développement Web, Mobile, Desktop et Installation de logiciel.",
  openGraph: {
    title: "Nos Services | Webworks & Consulting",
    description: "Des solutions sur mesure pour votre croissance digitale.",
    url: 'https://webworks-co.dev/service',
    siteName: 'Webworks & Consulting',
    images: [{ url: '/img/favicon_io/favicon-w-white.png', width: 1024, height: 1024, alt: 'Nos Services - Webworks & Consulting' }],
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Nos Services | Webworks & Consulting",
    description: "Développement Web, Mobile, Desktop et Installation de logiciel.",
    images: ['/img/favicon_io/favicon-w-white.png'],
  },
};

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
      <section className="bg-gray-50 py-16 md:py-24 mb-12 md:mb-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-4 md:mb-6">Nos <br /> <span className="gradient-text">Services.</span></h1>
          <nav className="flex justify-center space-x-4 text-[10px] md:text-sm font-bold uppercase tracking-widest text-foreground/40">
            <Link href="/" className="hover:text-primary transition-colors">Accueil</Link>
            <span>/</span>
            <span className="text-primary">Services</span>
          </nav>
        </div>
      </section>

      {/* 2. Service Grid */}
      <section className="pb-16 md:pb-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            {services.map((service, idx) => (
              <div key={idx} className="group bg-white p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] shadow-xl hover:shadow-2xl transition-all border border-gray-100 hover:-translate-y-2">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gray-50 rounded-xl md:rounded-2xl flex items-center justify-center mb-6 md:mb-10 group-hover:bg-primary group-hover:text-white transition-all">
                  <i className={`fa fa-${service.icon} text-xl md:text-2xl`}></i>
                </div>
                <h3 className="text-2xl md:text-3xl font-black mb-4 uppercase tracking-tighter">{service.title}</h3>
                <p className="text-base md:text-lg text-foreground/80 mb-8 md:mb-10 leading-relaxed">{service.desc}</p>
                <Link href={service.href} className="text-primary font-black uppercase tracking-widest text-[10px] md:text-xs inline-flex items-center group-hover:translate-x-2 transition-transform">
                  En savoir plus <i className="fa fa-arrow-right ml-2"></i>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Booking CTA */}
      <section className="py-16 md:py-32 bg-black text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-6xl font-black mb-8 md:mb-10 uppercase tracking-tighter leading-tight md:leading-none">PRÊT À LANCER <br /> <span className="text-primary">VOTRE PROJET ?</span></h2>
          <Link href="/booking" className="bg-primary text-white px-8 md:px-12 py-5 md:py-6 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-transform inline-block shadow-2xl shadow-primary/30 text-xs md:text-base">
            Réserver Maintenant
          </Link>
        </div>
      </section>
    </div>
  );
}
