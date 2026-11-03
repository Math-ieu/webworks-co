import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getTeamMembers } from "@/data/team";
import JsonLd, { getBreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Notre Équipe d'Ingénieurs Certifiés | Webworks & Co Casablanca",
  description:
    "Rencontrez l'équipe d'ingénieurs d'État diplômés (INSA, HESTIM) et certifiés (Meta, IBM, Cisco) de Webworks & Co à Casablanca, au service de vos projets au Maroc et dans le monde.",
  alternates: {
    canonical: "https://www.webworks-co.dev/equipe",
    languages: {
      "fr-MA": "https://www.webworks-co.dev/equipe",
      "fr-FR": "https://www.webworks-co.dev/equipe",
      "x-default": "https://www.webworks-co.dev/equipe",
    },
  },
  openGraph: {
    title: "Notre Équipe d'Ingénieurs Certifiés | Webworks & Co",
    description:
      "Des ingénieurs certifiés (IA, Big Data, Cyberdéfense) au service de votre innovation au Maroc et dans le monde.",
    url: "https://www.webworks-co.dev/equipe",
    siteName: "Webworks & Consulting",
    images: [
      {
        url: "https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png",
        width: 1024,
        height: 1024,
        alt: "Notre Équipe - Webworks & Consulting",
      },
    ],
    locale: "fr_MA",
    alternateLocale: ["fr_FR", "en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Notre Équipe | Webworks & Consulting",
    description: "Rencontrez nos ingénieurs experts en développement, IA et cybersécurité.",
    images: ["https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png"],
  },
};

export default function Team() {
  const teamMembers = getTeamMembers();
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Accueil", url: "https://www.webworks-co.dev" },
    { name: "Équipe", url: "https://www.webworks-co.dev/equipe" },
  ]);

  return (
    <div className="pt-28 md:pt-32 pb-20 md:pb-32">
      <JsonLd data={breadcrumbSchema} />

      {/* Page Header */}
      <section className="bg-[#070b14] text-white py-16 md:py-24 mb-16 md:mb-20 relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 digital-grid-dark opacity-60 pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-primary/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary font-mono text-xs font-semibold mb-4">
            <span>{"//"} INGÉNIEURS_DIPLÔMÉS_D_ÉTAT</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 text-white">
            L&apos;équipe <span className="gradient-text">Webworks.</span>
          </h1>

          <nav className="flex justify-center items-center space-x-3 text-xs font-mono uppercase tracking-widest text-white/50">
            <Link href="/" className="hover:text-primary transition-colors">root</Link>
            <span>/</span>
            <span className="text-primary font-bold">equipe</span>
          </nav>
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {teamMembers.map((member, idx) => (
            <div 
              key={idx} 
              className="group rounded-3xl p-6 md:p-8 bg-slate-50/70 border border-slate-200/80 hover:border-primary/40 hover:bg-white hover:shadow-xl transition-all duration-300 text-center"
            >
              <Link href={`/equipe/${member.slug}`} className="block">
                <div className="relative mb-6 inline-block">
                  <div className="w-56 h-56 md:w-64 md:h-64 rounded-2xl md:rounded-3xl overflow-hidden shadow-lg mx-auto relative border border-slate-200">
                    <Image 
                      src={member.img} 
                      alt={member.name} 
                      fill 
                      className="object-cover" 
                      sizes="(max-width: 768px) 100vw, 300px"
                    />
                  </div>
                  <div className="absolute -bottom-3 -right-3 bg-primary text-white w-9 h-9 rounded-xl flex items-center justify-center shadow-lg border border-white/20">
                    <i className="fa fa-code text-xs"></i>
                  </div>
                </div>
                <h3 className="text-xl md:text-2xl font-black mb-1 uppercase tracking-tight text-slate-900 group-hover:text-primary transition-colors">
                  {member.name}
                </h3>
              </Link>

              <p className="text-primary font-mono font-bold uppercase tracking-wider text-xs mb-6">
                {member.role}
              </p>
              
              <div className="flex flex-col items-center space-y-4 pt-4 border-t border-slate-200/60">
                <div className="flex justify-center space-x-3">
                  <a 
                    href={member.linkedin} 
                    target="_blank" 
                    rel="nofollow noopener noreferrer"
                    aria-label={`Profil LinkedIn de ${member.name}`}
                    className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center hover:bg-[#0077b5] hover:text-white hover:border-[#0077b5] transition-all shadow-xs text-slate-700"
                  >
                    <i className="fab fa-linkedin-in text-sm" aria-hidden="true"></i>
                  </a>
                  <a 
                    href={member.github} 
                    target="_blank" 
                    rel="nofollow noopener noreferrer"
                    aria-label={`Profil GitHub de ${member.name}`}
                    className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all shadow-xs text-slate-700"
                  >
                    <i className="fab fa-github text-sm" aria-hidden="true"></i>
                  </a>
                </div>
                <Link 
                  href={`/equipe/${member.slug}`}
                  aria-label={`Voir le profil complet de ${member.name}`}
                  className="font-mono text-xs uppercase tracking-widest text-slate-500 hover:text-primary transition-colors inline-flex items-center space-x-1"
                >
                  <span>Voir le profil détaillé</span>
                  <i className="fa fa-arrow-right text-[9px]" aria-hidden="true"></i>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
