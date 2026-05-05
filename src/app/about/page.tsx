import Link from "next/link";

export default function About() {
  return (
    <div className="pt-40">
      {/* 1. Page Header */}
      <section className="bg-gray-50 py-24 mb-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">À Propos <br /> <span className="gradient-text">De Nous.</span></h1>
          <nav className="flex justify-center space-x-4 text-sm font-bold uppercase tracking-widest text-foreground/40">
            <Link href="/" className="hover:text-primary transition-colors">Accueil</Link>
            <span>/</span>
            <span className="text-primary">À Propos</span>
          </nav>
        </div>
      </section>

      {/* 2. About Content */}
      <section className="pb-32">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2 relative">
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl">
                <img src="/img/web-design-header.jpg" alt="About" className="w-full" />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-0" />
            </div>
            <div className="lg:w-1/2">
              <h6 className="text-primary font-black uppercase tracking-[0.3em] mb-4">Notre Histoire</h6>
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-none tracking-tighter uppercase">L&apos;excellence <br /> <span className="gradient-text">En Devenir.</span></h2>
              <p className="text-xl text-foreground/80 mb-10 leading-relaxed">
                3 étudiants en Génie Informatique passionnés par les nouvelles technologies, nous avons décidé de partager notre passion et de vous en faire bénéficier en vous offrant des services de qualité faits avec rigueur.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                {["Travail Professionnel", "Délais Respectés", "Support 24/7", "Qualité Garantie"].map((text, i) => (
                  <div key={i} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-2xl">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center">
                      <i className="fa fa-check text-primary text-xs"></i>
                    </div>
                    <span className="font-bold">{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Fact Section (From original about.html) */}
      <section className="py-24 bg-black text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {[
              { label: "Années d.Expérience", value: "5", icon: "check" },
              { label: "Développeurs", value: "3", icon: "users-cog" },
              { label: "Clients Satisfaits", value: "2", icon: "users" },
              { label: "Projets Effectués", value: "5", icon: "wrench" }
            ].map((fact, idx) => (
              <div key={idx}>
                <div className="text-5xl font-black text-primary mb-2">{fact.value}</div>
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">{fact.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Team Section (From original about.html) */}
      <section className="py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <h6 className="text-primary font-black uppercase tracking-[0.3em] mb-4">Notre Équipe</h6>
            <h2 className="text-4xl md:text-6xl font-black leading-none tracking-tighter uppercase">Nos <span className="gradient-text">Développeurs.</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { name: "Jacob Wilson", role: "Full-Stack Dev", img: "/img/Jacob.jpg" },
              { name: "Komivi AGBEVIADE", role: "Full-Stack Dev", img: "/img/Jo.jpg" },
              { name: "Mathieu AKAKPO-DJAKPATA", role: "Full-Stack Dev", img: "/img/Mathieu.jpg" }
            ].map((member, idx) => (
              <div key={idx} className="text-center group">
                <div className="w-72 h-72 rounded-[4rem] overflow-hidden shadow-2xl mx-auto mb-10 transition-transform group-hover:scale-105 duration-500">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-3xl font-black mb-2 uppercase tracking-tighter">{member.name}</h3>
                <p className="text-primary font-bold uppercase tracking-widest text-xs mb-6">{member.role}</p>
                <div className="flex justify-center space-x-4">
                  {["facebook-f", "linkedin-in", "instagram"].map((s) => (
                    <a key={s} href="#" className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm">
                      <i className={`fab fa-${s}`}></i>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
