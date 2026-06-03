import { getTeamMembers } from "@/data/team";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getLocale } from "@/i18n/locale";

interface Props {
  params: Promise<{ slug: string }>;
}

const copy = {
  fr: {
    home: "Accueil",
    team: "Équipe",
    quickExpertise: "Expertise Rapide",
    linkedin: "Voir profil LinkedIn",
    education: "Parcours Académique",
    certifications: "Certifications Professionnelles",
    skillsTitle: "Compétences Professionnelles",
    skillsSubtitle: "Mon Talent",
    ctaTitlePrefix: "Prêt à collaborer avec",
    ctaBody:
      "Profitez de l'expertise de nos ingénieurs pour transformer vos idées en réalité sécurisée et performante.",
    ctaButton: "Démarrer un projet",
  },
  en: {
    home: "Home",
    team: "Team",
    quickExpertise: "Quick Expertise",
    linkedin: "View LinkedIn profile",
    education: "Education",
    certifications: "Professional Certifications",
    skillsTitle: "Professional Skills",
    skillsSubtitle: "My Talent",
    ctaTitlePrefix: "Ready to collaborate with",
    ctaBody:
      "Leverage our engineers' expertise to turn your ideas into secure, high-performance solutions.",
    ctaButton: "Start a project",
  },
} as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const member = getTeamMembers(locale).find((m) => m.slug === slug);
  if (!member) return {};
  return {
    title: locale === "fr" ? `${member.name} | Notre Équipe` : `${member.name} | Our Team`,
    description: member.bio,
    alternates: {
      canonical: `https://www.webworks-co.dev/${locale}/team/${slug}`,
      languages: {
        fr: `https://www.webworks-co.dev/fr/team/${slug}`,
        en: `https://www.webworks-co.dev/en/team/${slug}`,
      },
    },
  };
}

export default async function TeamMemberPage({ params }: Props) {
  const { slug } = await params;
  const locale = await getLocale();
  const t = copy[locale];
  const member = getTeamMembers(locale).find((m) => m.slug === slug);

  if (!member) {
    notFound();
  }

  return (
    <div className="pt-32 md:pt-40 pb-16 md:pb-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs md:text-sm font-bold uppercase tracking-widest text-foreground/40 mb-8 md:mb-12">
          <Link href={`/${locale}`} className="hover:text-primary transition-colors">{t.home}</Link>
          <span>/</span>
          <Link href={`/${locale}/team`} className="hover:text-primary transition-colors">{t.team}</Link>
          <span>/</span>
          <span className="text-primary">{member.name}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-12 md:gap-20 mb-20 md:mb-32">
          {/* Left: Image and Basic Info */}
          <div className="lg:w-1/3">
            <div className="relative group mb-8">
              <div className="aspect-square rounded-[3rem] md:rounded-[4rem] overflow-hidden shadow-2xl relative">
                <Image
                  src={member.img}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 400px"
                  priority
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-primary text-white p-6 md:p-8 rounded-3xl shadow-2xl z-10">
                <i className="fa fa-award text-2xl md:text-3xl"></i>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gray-50 p-8 rounded-[2.5rem] border border-gray-100">
                <h4 className="text-xs font-black uppercase tracking-widest text-foreground/40 mb-6">{t.quickExpertise}</h4>
                <div className="flex flex-wrap gap-3">
                  {member.skills.map((skill) => (
                    <span key={skill} className="bg-white px-4 py-2 rounded-xl text-xs font-bold shadow-sm border border-gray-100">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-3 bg-[#0077b5] text-white w-full py-5 rounded-[2rem] font-black uppercase tracking-widest hover:scale-[1.02] transition-transform shadow-xl shadow-[#0077b5]/20"
              >
                <i className="fab fa-linkedin-in text-xl"></i>
                <span>{t.linkedin}</span>
              </a>
            </div>
          </div>

          {/* Right: Detailed Description */}
          <div className="lg:w-2/3">
            <div className="mb-12 md:mb-16">
              <h1 className="text-4xl md:text-7xl font-black mb-4 uppercase tracking-tighter leading-none">
                {member.name.split(' ')[0]} <br />
                <span className="gradient-text">{member.name.split(' ').slice(1).join(' ')}</span>
              </h1>
              <p className="text-primary font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-sm md:text-base mb-8">
                {member.fullRole}
              </p>
              <p className="text-lg md:text-2xl text-foreground/70 leading-relaxed font-medium italic">
                &ldquo;{member.bio}&rdquo;
              </p>
            </div>

            {/* Education Section */}
            <section className="mb-16">
              <h3 className="text-xl md:text-2xl font-black mb-10 uppercase tracking-tight flex items-center">
                <span className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mr-4">
                  <i className="fa fa-graduation-cap text-primary text-sm"></i>
                </span>
                {t.education}
              </h3>
              <div className="space-y-12">
                {member.education.map((edu, i) => (
                  <div key={i} className="relative pl-10 border-l-2 border-primary/20 pb-4">
                    <div className="absolute top-0 left-[-11px] w-5 h-5 bg-primary rounded-full border-4 border-white shadow-md"></div>
                    <div className="mb-4">
                      <h4 className="text-lg md:text-xl font-black uppercase tracking-tight text-foreground">{edu.degree}</h4>
                      <div className="flex flex-wrap items-center gap-3 mt-2">
                        <span className="text-primary font-bold text-xs uppercase tracking-widest bg-primary/5 px-3 py-1 rounded-full">{edu.period}</span>
                        <span className="text-foreground/50 font-bold text-xs uppercase tracking-widest">{edu.institution}</span>
                        <span className="text-foreground/40 font-bold text-xs flex items-center">
                          <i className="fa fa-map-marker-alt mr-1 text-primary"></i>{edu.location}
                        </span>
                      </div>
                    </div>
                    <ul className="space-y-3">
                      {edu.highlights.map((highlight, hIdx) => (
                        <li key={hIdx} className="flex items-start text-sm md:text-base text-foreground/70 leading-relaxed">
                          <i className="fa fa-chevron-right text-[10px] text-primary mt-1.5 mr-3 flex-shrink-0"></i>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Certifications Section */}
            <section>
              <h3 className="text-xl md:text-2xl font-black mb-8 uppercase tracking-tight flex items-center">
                <span className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mr-4">
                  <i className="fa fa-certificate text-primary text-sm"></i>
                </span>
                {t.certifications}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {member.certifications.map((cert, i) => (
                  <div key={i} className="flex items-center p-5 bg-gray-50 rounded-2xl border border-gray-100 group hover:bg-white hover:shadow-xl transition-all duration-300">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm mr-4 flex-shrink-0 group-hover:scale-110 transition-transform">
                      <i className="fa fa-check-circle text-primary text-lg"></i>
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase tracking-tight text-foreground leading-tight mb-1">{cert.name}</p>
                      <p className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">{cert.issuer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Professional Skills Section */}
        <section className="py-20 border-t border-gray-100">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-black mb-2 uppercase tracking-tight">{t.skillsTitle}</h2>
            <p className="text-primary font-medium italic text-lg opacity-80">{t.skillsSubtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
            {member.professionalSkills.map((skill, idx) => (
              <div key={idx}>
                <div className="flex justify-between items-end mb-4">
                  <h4 className="text-xl font-black uppercase tracking-tighter">{skill.name}</h4>
                  <span className="text-primary font-black text-sm">{skill.percentage}%</span>
                </div>
                <div className="h-0.5 w-full bg-gray-100 relative mb-6">
                  <div
                    className="absolute top-0 left-0 h-full bg-primary"
                    style={{ width: `${skill.percentage}%` }}
                  >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-primary rounded-full border-2 border-white shadow-md"></div>
                  </div>
                </div>
                <p className="text-sm text-foreground/60 leading-relaxed font-medium">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <div className="mt-16 md:mt-32 p-8 md:p-24 bg-black rounded-[3rem] md:rounded-[5rem] text-white relative overflow-hidden text-center">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full -mr-48 -mt-48 blur-[100px]"></div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <h3 className="text-3xl md:text-6xl font-black mb-6 uppercase tracking-tighter leading-tight">
              {t.ctaTitlePrefix} <span className="text-primary">{member.name.split(' ')[0]}</span> ?
            </h3>
            <p className="text-white/60 mb-10 text-lg md:text-xl font-bold leading-relaxed">
              {t.ctaBody}
            </p>
            <Link href={`/${locale}/booking`} className="inline-block bg-primary text-white px-12 py-6 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-transform shadow-2xl shadow-primary/40">
              {t.ctaButton}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
