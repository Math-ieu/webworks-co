import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getTeamMembers } from "@/data/team";
import JsonLd, { getBreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "À Propos | Webworks & Consulting",
  description:
    "Découvrez Webworks & Consulting : agence d'ingénierie logicielle, IA et cybersécurité basée à Casablanca (Maroc), accompagnant des clients du monde entier.",
  alternates: {
    canonical: "https://www.webworks-co.dev/a-propos",
  },
  openGraph: {
    title: "À Propos | Webworks & Consulting",
    description:
      "Notre agence d'élite à Casablanca et à l'international conjugue Ingénierie Logicielle, IA de pointe et Cybersécurité.",
    url: "https://www.webworks-co.dev/a-propos",
    siteName: "Webworks & Consulting",
    images: [
      {
        url: "https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png",
        width: 1024,
        height: 1024,
        alt: "À Propos - Webworks & Consulting",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "À Propos | Webworks & Consulting",
    description:
      "Découvrez l'histoire de notre agence web et entreprise de service informatique d'élite au Maroc et dans le monde.",
    images: ["https://www.webworks-co.dev/img/favicon_io/favicon-w-white.png"],
  },
};

const factsList = [
  { label: "Années d'Expérience", value: "5", icon: "check" },
  { label: "Développeurs Experts", value: "3", icon: "users-cog" },
  { label: "Projets Réalisés", value: "+200", icon: "code-branch" },
];

const highlightsList = ["Travail Professionnel", "Délais Respectés", "Support 24/7", "Qualité Garantie"];

export default function About() {
  const teamMembers = getTeamMembers();
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Accueil", url: "https://www.webworks-co.dev" },
    { name: "À Propos", url: "https://www.webworks-co.dev/a-propos" },
  ]);

  return (
    <div className="pt-40">
      <JsonLd data={breadcrumbSchema} />
      {/* 1. Page Header */}
      <section className="bg-gray-50 py-16 md:py-24 mb-12 md:mb-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-4 md:mb-6">À Propos <br /> <span className="gradient-text">De Nous.</span></h1>
          <nav className="flex justify-center space-x-4 text-[10px] md:text-sm font-bold uppercase tracking-widest text-foreground/40">
            <Link href="/" className="hover:text-primary transition-colors">Accueil</Link>
            <span>/</span>
            <span className="text-primary">À Propos</span>
          </nav>
        </div>
      </section>

      {/* 2. About Content */}
      <section className="pb-16 md:pb-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12 md:gap-20">
            <div className="lg:w-1/2 relative w-full aspect-video lg:aspect-square h-[300px] md:h-[500px]">
              <div className="relative z-10 rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl w-full h-full">
                <Image 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80" 
                  alt="Webworks Excellence" 
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-48 h-48 md:w-64 md:h-64 bg-primary/20 rounded-full blur-3xl -z-0" />
            </div>
            <div className="lg:w-1/2">
              <h6 className="text-primary font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 text-xs md:text-sm">Notre Histoire</h6>
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-6 md:mb-8 leading-tight md:leading-none tracking-tighter uppercase">L&apos;excellence <br /> <span className="gradient-text">En Devenir.</span></h2>
              <p className="text-lg md:text-xl text-foreground/80 mb-8 md:mb-10 leading-relaxed">
                3 ingénieurs diplômés d&apos;État en Génie Informatique, IA et Cyberdéfense, nous combinons nos expertises pour vous offrir des solutions logicielles d&apos;élite, conçues avec la plus haute rigueur technique et sécurisées par design.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-8 md:mb-12">
                {highlightsList.map((text, i) => (
                  <div key={i} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl md:rounded-2xl">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center">
                      <i className="fa fa-check text-primary text-[10px]"></i>
                    </div>
                    <span className="font-bold text-sm md:text-base">{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Fact Section */}
      <section className="py-16 md:py-24 bg-black text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-center max-w-4xl mx-auto">
            {factsList.map((fact, idx) => (
              <div key={idx}>
                <div className="text-3xl md:text-5xl font-black text-primary mb-1 md:mb-2">{fact.value}</div>
                <div className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-white/40">{fact.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Team Section */}
      <section className="py-16 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 md:mb-24">
            <h6 className="text-primary font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 text-xs md:text-sm">Notre Équipe</h6>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black leading-tight md:leading-none tracking-tighter uppercase">Nos <span className="gradient-text">Développeurs.</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="text-center group">
                <Link href={`/equipe/${member.slug}`} className="block">
                  <div className="w-64 h-64 md:w-72 md:h-72 rounded-[3rem] md:rounded-[4rem] overflow-hidden shadow-2xl mx-auto mb-8 md:mb-10 transition-transform group-hover:scale-105 duration-500 relative">
                    <Image 
                      src={member.img} 
                      alt={member.name} 
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 300px"
                    />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black mb-2 uppercase tracking-tighter transition-colors group-hover:text-primary">{member.name}</h3>
                </Link>
                <p className="text-primary font-bold uppercase tracking-widest text-[10px] md:text-xs mb-6">{member.role}</p>
                <div className="flex flex-col items-center space-y-6">
                  <div className="flex justify-center space-x-3 md:space-x-4">
                    <a 
                      href={member.linkedin} 
                      target="_blank" 
                      rel="nofollow noopener noreferrer"
                      aria-label={`Profil LinkedIn de ${member.name}`}
                      className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-gray-50 flex items-center justify-center hover:bg-[#0077b5] hover:text-white transition-all shadow-sm"
                    >
                      <i className="fab fa-linkedin-in text-sm md:text-base" aria-hidden="true"></i>
                    </a>
                    <a 
                      href={member.github} 
                      target="_blank" 
                      rel="nofollow noopener noreferrer"
                      aria-label={`Profil GitHub de ${member.name}`}
                      className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-gray-50 flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-sm"
                    >
                      <i className="fab fa-github text-sm md:text-base" aria-hidden="true"></i>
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
        </div>
      </section>
    </div>
  );
}
