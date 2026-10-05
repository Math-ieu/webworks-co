import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getTeamMembers } from "@/data/team";
import JsonLd, { getBreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Notre Équipe | Webworks & Consulting",
  description:
    "Rencontrez l'équipe Webworks : ingénieurs diplômés d'État certifiés en IA, Big Data et cyberdéfense (INSA, HESTIM) à votre service au Maroc et ailleurs.",
  alternates: {
    canonical: "https://www.webworks-co.dev/equipe",
  },
  openGraph: {
    title: "Notre Équipe | Webworks & Consulting",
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
    locale: "fr_FR",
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
    <div className="pt-32 md:pt-40 pb-16 md:pb-32">
      <JsonLd data={breadcrumbSchema} />
      <section className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <h1 className="text-4xl md:text-6xl font-black mb-4 md:mb-6 uppercase tracking-tighter">L&apos;équipe <br className="md:hidden" /> <span className="gradient-text">Webworks.</span></h1>
          <p className="text-base md:text-xl text-foreground/60 leading-relaxed font-bold">Des experts passionnés par le code et l&apos;innovation, unis pour la réussite de vos projets.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16">
          {teamMembers.map((member, idx) => (
            <div key={idx} className="text-center group">
              <Link href={`/equipe/${member.slug}`} className="block">
                <div className="relative mb-6 md:mb-8 inline-block">
                  <div className="w-48 h-48 md:w-64 md:h-64 rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-2xl transition-transform group-hover:scale-105 duration-500 relative">
                    <Image 
                      src={member.img} 
                      alt={member.name} 
                      fill 
                      className="object-cover" 
                      sizes="(max-width: 768px) 100vw, 300px"
                    />
                  </div>
                  <div className="absolute -bottom-3 -right-3 md:-bottom-4 md:-right-4 bg-primary text-white p-3 md:p-4 rounded-xl md:rounded-2xl shadow-xl">
                    <i className="fa fa-code text-sm md:text-base"></i>
                  </div>
                </div>
                <h3 className="text-xl md:text-2xl font-black mb-1 md:mb-2 uppercase tracking-tighter transition-colors group-hover:text-primary">{member.name}</h3>
              </Link>
              <p className="text-primary font-black mb-4 md:mb-6 uppercase tracking-widest text-[10px] md:text-xs">{member.role}</p>
              
              <div className="flex flex-col items-center space-y-6">
                <div className="flex justify-center space-x-3">
                  <a 
                    href={member.linkedin} 
                    target="_blank" 
                    rel="nofollow noopener noreferrer"
                    aria-label={`Profil LinkedIn de ${member.name}`}
                    className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center hover:bg-[#0077b5] hover:text-white transition-all shadow-sm"
                  >
                    <i className="fab fa-linkedin-in text-sm" aria-hidden="true"></i>
                  </a>
                  <a 
                    href={member.github} 
                    target="_blank" 
                    rel="nofollow noopener noreferrer"
                    aria-label={`Profil GitHub de ${member.name}`}
                    className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-sm"
                  >
                    <i className="fab fa-github text-sm" aria-hidden="true"></i>
                  </a>
                </div>
                <Link 
                  href={`/equipe/${member.slug}`}
                  aria-label={`Voir le profil complet de ${member.name}`}
                  className="text-[10px] md:text-xs font-black uppercase tracking-widest text-foreground/40 hover:text-primary transition-colors flex items-center group-hover:translate-x-1 duration-300"
                >
                  Voir le profil <i className="fa fa-arrow-right ml-2 text-[8px]" aria-hidden="true"></i>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
