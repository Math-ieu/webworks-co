import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getTeamMembers } from "@/data/team";
import { getLocale } from "@/i18n/locale";
import type { Locale } from "@/i18n/config";

const metadataByLocale: Record<Locale, Metadata> = {
  fr: {
    title: "À Propos | Webworks & Consulting",
    description: "En tant qu'agence web et entreprise de service informatique de premier plan, découvrez notre histoire, notre vision d'excellence et notre rigueur.",
    alternates: {
      canonical: "https://www.webworks-co.dev/fr/about",
      languages: {
        fr: "https://www.webworks-co.dev/fr/about",
        en: "https://www.webworks-co.dev/en/about",
      },
    },
    openGraph: {
      title: "À Propos | Webworks & Consulting",
      description: "Notre agence web et de service informatique d'élite conjugue Expertise, Innovation et Excellence digitale.",
      url: "https://www.webworks-co.dev/fr/about",
      siteName: "Webworks & Consulting",
      images: [{ url: "/img/favicon_io/favicon-w-white.png", width: 1024, height: 1024, alt: "À Propos - Webworks & Consulting" }],
      locale: "fr_FR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "À Propos | Webworks & Consulting",
      description: "Découvrez l'histoire de notre agence web et entreprise de service informatique d'élite.",
      images: ["/img/favicon_io/favicon-w-white.png"],
    },
  },
  en: {
    title: "About Us | Webworks & Consulting",
    description: "Discover our story as an elite web agency and IT services company, our vision, and our commitment to digital excellence.",
    alternates: {
      canonical: "https://www.webworks-co.dev/en/about",
      languages: {
        fr: "https://www.webworks-co.dev/fr/about",
        en: "https://www.webworks-co.dev/en/about",
      },
    },
    openGraph: {
      title: "About Us | Webworks & Consulting",
      description: "Our web agency and IT services firm combines Expertise, Innovation, and Digital Excellence.",
      url: "https://www.webworks-co.dev/en/about",
      siteName: "Webworks & Consulting",
      images: [{ url: "/img/favicon_io/favicon-w-white.png", width: 1024, height: 1024, alt: "About - Webworks & Consulting" }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "About Us | Webworks & Consulting",
      description: "Discover the story behind our elite web agency and IT services firm.",
      images: ["/img/favicon_io/favicon-w-white.png"],
    },
  },
};

const copy = {
  fr: {
    title: "À Propos",
    titleAccent: "De Nous.",
    home: "Accueil",
    about: "À Propos",
    storyLabel: "Notre Histoire",
    storyTitle: "L'excellence",
    storyTitleAccent: "En Devenir.",
    storyText:
      "3 étudiants en Génie Informatique passionnés par les nouvelles technologies, nous avons décidé de partager notre passion et de vous en faire bénéficier en vous offrant des services de qualité faits avec rigueur.",
    highlights: ["Travail Professionnel", "Délais Respectés", "Support 24/7", "Qualité Garantie"],
    facts: [
      { label: "Années d'Expérience", value: "5", icon: "check" },
      { label: "Développeurs", value: "3", icon: "users-cog" },
      { label: "Clients Satisfaits", value: "2", icon: "users" },
      { label: "Projets Effectués", value: "5", icon: "wrench" },
    ],
    teamLabel: "Notre Équipe",
    teamTitle: "Nos",
    teamTitleAccent: "Développeurs.",
    viewProfile: "Voir le profil",
  },
  en: {
    title: "About",
    titleAccent: "Us.",
    home: "Home",
    about: "About",
    storyLabel: "Our Story",
    storyTitle: "Excellence",
    storyTitleAccent: "In the Making.",
    storyText:
      "Three computer engineering students passionate about new technologies, we decided to share our passion and deliver high-quality services with rigor.",
    highlights: ["Professional Work", "On-time Delivery", "24/7 Support", "Quality Guaranteed"],
    facts: [
      { label: "Years of Experience", value: "5", icon: "check" },
      { label: "Developers", value: "3", icon: "users-cog" },
      { label: "Happy Clients", value: "2", icon: "users" },
      { label: "Projects Delivered", value: "5", icon: "wrench" },
    ],
    teamLabel: "Our Team",
    teamTitle: "Our",
    teamTitleAccent: "Developers.",
    viewProfile: "View profile",
  },
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return metadataByLocale[locale];
}

export default async function About() {
  const locale = await getLocale();
  const t = copy[locale];
  const teamMembers = getTeamMembers(locale);

  return (
    <div className="pt-40">
      {/* 1. Page Header */}
      <section className="bg-gray-50 py-16 md:py-24 mb-12 md:mb-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-4 md:mb-6">{t.title} <br /> <span className="gradient-text">{t.titleAccent}</span></h1>
          <nav className="flex justify-center space-x-4 text-[10px] md:text-sm font-bold uppercase tracking-widest text-foreground/40">
            <Link href={`/${locale}`} className="hover:text-primary transition-colors">{t.home}</Link>
            <span>/</span>
            <span className="text-primary">{t.about}</span>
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
                  src="/img/web-design-header.jpg" 
                  alt="Webworks Excellence" 
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-48 h-48 md:w-64 md:h-64 bg-primary/20 rounded-full blur-3xl -z-0" />
            </div>
            <div className="lg:w-1/2">
              <h6 className="text-primary font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 text-xs md:text-sm">{t.storyLabel}</h6>
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-6 md:mb-8 leading-tight md:leading-none tracking-tighter uppercase">{t.storyTitle} <br /> <span className="gradient-text">{t.storyTitleAccent}</span></h2>
              <p className="text-lg md:text-xl text-foreground/80 mb-8 md:mb-10 leading-relaxed">{t.storyText}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-8 md:mb-12">
                {t.highlights.map((text, i) => (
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
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
            {t.facts.map((fact, idx) => (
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
            <h6 className="text-primary font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 text-xs md:text-sm">{t.teamLabel}</h6>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black leading-tight md:leading-none tracking-tighter uppercase">{t.teamTitle} <span className="gradient-text">{t.teamTitleAccent}</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="text-center group">
                <Link href={`/${locale}/team/${member.slug}`} className="block">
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
                    {["linkedin-in", "instagram"].map((s) => (
                      <a 
                        key={s} 
                        href={s === "linkedin-in" ? member.linkedin : "#"} 
                        target={s === "linkedin-in" ? "_blank" : undefined}
                        rel={s === "linkedin-in" ? "noopener noreferrer" : undefined}
                        className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-gray-50 flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm"
                      >
                        <i className={`fab fa-${s} text-sm md:text-base`}></i>
                      </a>
                    ))}
                  </div>
                  <Link 
                    href={`/${locale}/team/${member.slug}`}
                    className="text-[10px] md:text-xs font-black uppercase tracking-widest text-foreground/40 hover:text-primary transition-colors flex items-center group-hover:translate-x-1 duration-300"
                  >
                    {t.viewProfile} <i className="fa fa-arrow-right ml-2 text-[8px]"></i>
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
