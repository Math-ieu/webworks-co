import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getTeamMembers } from "@/data/team";
import JsonLd, { getBreadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "À Propos de Webworks & Co | Agence d'Ingénierie à Casablanca & International",
  description:
    "Découvrez Webworks & Co : agence d'ingénierie logicielle, IA et cybersécurité fondée par des ingénieurs d'État à Casablanca (Maroc), accompagnant des clients locaux et mondiaux.",
  alternates: {
    canonical: "https://www.webworks-co.dev/a-propos",
    languages: {
      "fr-MA": "https://www.webworks-co.dev/a-propos",
      "fr-FR": "https://www.webworks-co.dev/a-propos",
      "x-default": "https://www.webworks-co.dev/a-propos",
    },
  },
  openGraph: {
    title: "À Propos de Webworks & Co | Casablanca & International",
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
    locale: "fr_MA",
    alternateLocale: ["fr_FR", "en_US"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "À Propos de Webworks & Co | Casablanca & International",
    description:
      "Ingénieurs d'État certifiés au service de vos projets digitaux au Maroc et dans le monde.",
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
    <div className="pt-28 md:pt-32">
      <JsonLd data={breadcrumbSchema} />

      {/* 1. Page Header */}
      <section className="bg-[#070b14] text-white py-16 md:py-24 mb-12 md:mb-16 relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 digital-grid-dark opacity-60 pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-primary/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary font-mono text-xs font-semibold mb-4">
            <span>{"//"} ADN_&amp;_INGÉNIERIE_LOGICIELLE</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 text-white">
            À Propos <span className="gradient-text">De Nous.</span>
          </h1>

          <nav className="flex justify-center items-center space-x-3 text-xs font-mono uppercase tracking-widest text-white/50">
            <Link href="/" className="hover:text-primary transition-colors">root</Link>
            <span>/</span>
            <span className="text-primary font-bold">a-propos</span>
          </nav>
        </div>
      </section>

      {/* 2. About Content */}
      <section className="pb-16 md:pb-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12 md:gap-16">
            <div className="lg:w-1/2 relative w-full h-[320px] md:h-[460px]">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl w-full h-full border border-slate-200">
                <Image 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80" 
                  alt="Webworks Excellence" 
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-slate-950/85 backdrop-blur-md border border-white/10 font-mono text-[10px] text-white/80">
                  <span>LOC: 33.5898° N, 7.6330° W // HQ CASABLANCA</span>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs font-semibold mb-4">
                <span>{"//"} NOTRE_PARCOURS</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 leading-tight tracking-tighter text-slate-900 uppercase">
                L&apos;excellence <br />
                <span className="gradient-text">En Action.</span>
              </h2>
              <p className="text-base md:text-lg text-slate-600 mb-8 leading-relaxed">
                3 ingénieurs diplômés d&apos;État en Génie Informatique, IA et Cyberdéfense, nous unissons nos expertises pour offrir aux entreprises des solutions logicielles d&apos;élite, conçues avec la plus haute rigueur technique et sécurisées par design dès leur conception.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
                {highlightsList.map((text, i) => (
                  <div key={i} className="flex items-center space-x-3 p-3.5 bg-slate-50 rounded-xl border border-slate-200/60">
                    <div className="w-6 h-6 bg-primary/10 rounded-lg flex items-center justify-center text-primary shrink-0">
                      <i className="fa fa-check text-[10px]"></i>
                    </div>
                    <span className="font-bold text-xs text-slate-800 uppercase tracking-wider">{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Fact Section */}
      <section className="py-20 md:py-24 bg-[#070b14] text-white relative overflow-hidden border-y border-white/10">
        <div className="absolute inset-0 digital-dots-dark opacity-35 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center max-w-4xl mx-auto">
            {factsList.map((fact, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-4xl md:text-5xl font-black font-mono tracking-tight text-white mb-2">{fact.value}</div>
                <div className="text-xs font-bold uppercase tracking-wider text-white/50">{fact.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Team Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 md:mb-20 max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs font-semibold mb-4">
              <span>{"//"} INGÉNIEURS_CERTIFIÉS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tighter uppercase text-slate-900">
              Nos <span className="gradient-text">Experts.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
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
                    <span>Voir le profil</span>
                    <i className="fa fa-arrow-right text-[9px]" aria-hidden="true"></i>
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
