import Link from "next/link";
import Image from "next/image";
import { getTeamMembers } from "@/data/team";
import JsonLd, { getBreadcrumbSchema } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { KEY_COMMITMENTS } from "@/data/company";

export const metadata = buildMetadata({
  title: "À Propos de Webworks & Consulting | Agence Web & Ingénierie à Casablanca",
  description:
    "Découvrez Webworks & Consulting à Casablanca (Maroc) : 3 ingénieurs diplômés INSA & HESTIM dédiés à la création de sites web, applications mobiles, IA et cybersécurité.",
  path: "/a-propos",
  ogAlt: "À Propos - Webworks & Consulting Casablanca",
});

const highlightsList = [
  "Interlocuteurs directs",
  "Devis fixe & jalons clairs",
  "Code 100 % cédé au client",
  "Conformité Loi 09-08 & OWASP",
];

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
            <span>CASABLANCA • MAROC</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter mb-4 text-white">
            À Propos de <span className="gradient-text">Webworks &amp; Consulting.</span>
          </h1>

          <nav className="flex justify-center items-center space-x-3 text-xs font-mono uppercase tracking-widest text-white/50">
            <Link href="/" className="hover:text-primary transition-colors">Accueil</Link>
            <span>/</span>
            <span className="text-primary font-bold">À Propos</span>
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
                  alt="Équipe d'ingénieurs Webworks & Consulting à Casablanca" 
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-slate-950/85 backdrop-blur-md border border-white/10 font-mono text-[10px] text-white/80">
                  <span>MAARIF, CASABLANCA • RENDEZ-VOUS EN PRÉSENTIEL OU VISIO</span>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs font-semibold mb-4">
                <span>NOTRE APPROCHE</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 leading-tight tracking-tighter text-slate-900 uppercase">
                Un collectif d&apos;ingénieurs <br />
                <span className="gradient-text">À taille humaine.</span>
              </h2>
              <p className="text-base md:text-lg text-slate-600 mb-8 leading-relaxed">
                Formés à HESTIM (Casablanca) et à l&apos;INSA Hauts-de-France en génie logiciel, intelligence artificielle et cyberdéfense, nous travaillons directement avec nos clients sans intermédiaires commerciaux. Chaque projet bénéficie d&apos;un devis détaillé, de points hebdomadaires et d&apos;une remise complète du code source.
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center max-w-5xl mx-auto">
            {KEY_COMMITMENTS.map((fact, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-4xl md:text-5xl font-black font-mono tracking-tight text-white mb-2">{fact.value}</div>
                <div className="text-xs font-bold uppercase tracking-wider text-white mb-2">{fact.label}</div>
                <p className="text-xs text-white/60 leading-relaxed">{fact.detail}</p>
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
                      rel="noopener noreferrer"
                      aria-label={`Profil LinkedIn de ${member.name}`}
                      className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center hover:bg-[#0077b5] hover:text-white hover:border-[#0077b5] transition-all shadow-xs text-slate-700"
                    >
                      <i className="fab fa-linkedin-in text-sm" aria-hidden="true"></i>
                    </a>
                    <a 
                      href={member.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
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
