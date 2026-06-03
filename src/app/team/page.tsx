import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getTeamMembers } from "@/data/team";
import { getLocale } from "@/i18n/locale";
import type { Locale } from "@/i18n/config";

const metadataByLocale: Record<Locale, Metadata> = {
  fr: {
    title: "Notre Équipe | Webworks & Consulting",
    description: "Rencontrez nos experts passionés : développeurs full-stack dédiés à la réussite de vos projets numériques.",
    alternates: {
      canonical: "https://www.webworks-co.dev/fr/team",
      languages: {
        fr: "https://www.webworks-co.dev/fr/team",
        en: "https://www.webworks-co.dev/en/team",
      },
    },
    openGraph: {
      title: "Notre Équipe | Webworks & Consulting",
      description: "Des ingénieurs certifiés (IA, Big Data, Cyberdéfense) au service de votre innovation.",
      url: "https://www.webworks-co.dev/fr/team",
      siteName: "Webworks & Consulting",
      images: [{ url: "/img/favicon_io/favicon-w-white.png", width: 1024, height: 1024, alt: "Notre Équipe - Webworks & Consulting" }],
      locale: "fr_FR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Notre Équipe | Webworks & Consulting",
      description: "Rencontrez nos experts passionés en développement et cybersécurité.",
      images: ["/img/favicon_io/favicon-w-white.png"],
    },
  },
  en: {
    title: "Our Team | Webworks & Consulting",
    description: "Meet our passionate experts: full-stack developers dedicated to your digital success.",
    alternates: {
      canonical: "https://www.webworks-co.dev/en/team",
      languages: {
        fr: "https://www.webworks-co.dev/fr/team",
        en: "https://www.webworks-co.dev/en/team",
      },
    },
    openGraph: {
      title: "Our Team | Webworks & Consulting",
      description: "Certified engineers (AI, Big Data, Cyber Defense) serving your innovation.",
      url: "https://www.webworks-co.dev/en/team",
      siteName: "Webworks & Consulting",
      images: [{ url: "/img/favicon_io/favicon-w-white.png", width: 1024, height: 1024, alt: "Our Team - Webworks & Consulting" }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Our Team | Webworks & Consulting",
      description: "Meet our experts in development and cybersecurity.",
      images: ["/img/favicon_io/favicon-w-white.png"],
    },
  },
};

const copy = {
  fr: {
    title: "L'équipe",
    titleAccent: "Webworks.",
    subtitle: "Des experts passionnés par le code et l'innovation, unis pour la réussite de vos projets.",
    viewProfile: "Voir le profil",
  },
  en: {
    title: "The Webworks",
    titleAccent: "Team.",
    subtitle: "Passionate experts in code and innovation, united for the success of your projects.",
    viewProfile: "View profile",
  },
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return metadataByLocale[locale];
}

export default async function Team() {
  const locale = await getLocale();
  const t = copy[locale];
  const teamMembers = getTeamMembers(locale);

  return (
    <div className="pt-32 md:pt-40 pb-16 md:pb-32">
      <section className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <h1 className="text-4xl md:text-6xl font-black mb-4 md:mb-6 uppercase tracking-tighter">{t.title} <br className="md:hidden" /> <span className="gradient-text">{t.titleAccent}</span></h1>
          <p className="text-base md:text-xl text-foreground/60 leading-relaxed font-bold">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16">
          {teamMembers.map((member, idx) => (
            <div key={idx} className="text-center group">
              <Link href={`/${locale}/team/${member.slug}`} className="block">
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
                <div className="flex justify-center space-x-4">
                  {["linkedin-in", "instagram"].map((s) => (
                    <a 
                      key={s} 
                      href={s === "linkedin-in" ? member.linkedin : "#"} 
                      target={s === "linkedin-in" ? "_blank" : undefined}
                      rel={s === "linkedin-in" ? "noopener noreferrer" : undefined}
                      className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center hover:bg-primary hover:text-white transition-all"
                    >
                      <i className={`fab fa-${s}`}></i>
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
      </section>
    </div>
  );
}
