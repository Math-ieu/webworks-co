import Link from "next/link";
import Image from "next/image";
import HomeBookingForm from "@/components/HomeBookingForm";
import { getTeamMembers } from "@/data/team";
import { getLocale } from "@/i18n/locale";

const copy = {
  fr: {
    hero: {
      tag: "Expertise Digitale & Cybersécurité",
      title: "CONCEVEZ L'AVENIR",
      titleAccent: "SÉCURISÉ.",
      subtitle:
        "Webworks & Co propulse votre vision avec des solutions de pointe, l'intégration d'IA de dernière génération et un niveau de sécurité d'élite.",
      primaryCta: "Lancer un projet",
      secondaryCta: "Nos Services",
    },
    serviceTop: {
      items: [
        { title: "Développement Web", icon: "code", color: "blue", img: "/img/web-dev.png", priority: true },
        { title: "Applications Mobiles", icon: "mobile-alt", color: "purple", img: "/img/mobile.jpg", priority: false },
        { title: "IA & Applications Métiers", icon: "laptop", color: "indigo", img: "/img/creation-site.jpg", priority: false },
      ],
    },
    certs: {
      label: "Ingénieurs Certifiés",
      title: "NOTRE EXPERTISE",
      titleAccent: "VALIDÉE.",
      desc: "Chacun de nos ingénieurs détient des certifications d'élite reconnues mondialement auprès des plus grands leaders de l'industrie technologique.",
      verify: "Vérifier sur Credly",
      items: [
        { name: "Cisco CyberOps Associate", desc: "Expertise validée par Cisco en surveillance de sécurité active, analyse de menaces et réponse aux incidents cyber.", img: "/img/cyberops-associate.png", credly: "https://www.credly.com/badges/824d958f-1cd9-4921-85e7-4bf5d23c8b1b/public_url" },
        { name: "Meta Back-End Developer", desc: "Maîtrise complète de l'architecture serveur, de la conception d'APIs complexes et de la gestion de bases de données par Meta.", img: "/img/meta-back-end-developer-certificate.png", credly: "https://www.credly.com/badges/56e8bb33-defc-4709-a5e9-b7b9adf9e887/public_url" },
        { name: "IBM Data Science Professional", desc: "Ingénierie avancée des données de masse (Big Data), Machine Learning et Intelligence Artificielle certifiée par IBM.", img: "/img/ibm-data-science-professional-certificate.png", credly: "https://www.credly.com/badges/e4eab261-a2f7-47df-9d4f-8efdc0871321/public_url" }
      ]
    },
    about: {
      label: "À Propos",
      title: "VOUS POUVEZ COMPTER",
      titleAccent: "SUR NOUS.",
      text:
        "3 ingénieurs en formation passionnés, unis pour offrir des services digitaux d'une qualité technique irréprochable. Nous transformons la complexité en solutions robustes et sécurisées.",
      bullets: ["Ingénierie de sécurité d'élite", "Solutions sécurisées par design", "Disponibilité 24/7"],
      quickContact: "Contact Rapide",
    },
    facts: {
      items: [
        { label: "Années d'Expérience", value: "5", icon: "check" },
        { label: "Développeurs", value: "3", icon: "users-cog" },
        { label: "Clients Satisfaits", value: "2", icon: "users" },
        { label: "Projets Effectués", value: "5", icon: "wrench" },
      ],
    },
    services: {
      label: "Nos Services",
      title: "EXPLOREZ NOS",
      titleAccent: "EXPERTISES.",
      learnMore: "En savoir plus",
      items: [
        { title: "Développement Web", desc: "Applications web sur mesure, sécurisées et hautement performantes.", icon: "code", href: "/web" },
        { title: "Applications Mobiles", desc: "Apps iOS & Android natives et hybrides intuitives et stables.", icon: "mobile-alt", href: "/mobile" },
        { title: "IA & Logiciels Métiers", desc: "Intégration d'Intelligence Artificielle et logiciels métier avancés.", icon: "desktop", href: "/desktop" },
        { title: "Audit & Cybersécurité", desc: "Audits de vulnérabilités, Pentesting et sécurisation d'infrastructures.", icon: "shield-halved", href: "/cybersecurity" },
      ],
    },
    booking: {
      title: "PRÊT À",
      titleAccent: "DÉCOLLER ?",
      body: "Laissez-nous vos coordonnées et nous vous recontacterons pour discuter de votre prochain grand projet sécurisé.",
      perks: ["Consultation gratuite", "Analyse personnalisée"],
    },
    team: {
      label: "Notre Équipe",
      title: "Les Experts",
      titleAccent: "Webworks.",
      viewProfile: "Voir le profil",
    },
  },
  en: {
    hero: {
      tag: "Digital Expertise & Cybersecurity",
      title: "DESIGN THE FUTURE",
      titleAccent: "SECURED.",
      subtitle:
        "Webworks & Co propels your vision with cutting-edge tech, next-gen AI integration, and elite-level security.",
      primaryCta: "Start a project",
      secondaryCta: "Our Services",
    },
    serviceTop: {
      items: [
        { title: "Web Development", icon: "code", color: "blue", img: "/img/web-dev.png", priority: true },
        { title: "Mobile Apps", icon: "mobile-alt", color: "purple", img: "/img/mobile.jpg", priority: false },
        { title: "AI & Custom Apps", icon: "laptop", color: "indigo", img: "/img/creation-site.jpg", priority: false },
      ],
    },
    certs: {
      label: "Certified Engineers",
      title: "VALIDATED",
      titleAccent: "EXPERTISE.",
      desc: "Each of our engineers holds elite, globally recognized certifications from the leading giants in the technology industry.",
      verify: "Verify on Credly",
      items: [
        { name: "Cisco CyberOps Associate", desc: "Validated Cisco expertise in active security monitoring, threat analysis, and cyber incident response.", img: "/img/cyberops-associate.png", credly: "https://www.credly.com/badges/824d958f-1cd9-4921-85e7-4bf5d23c8b1b/public_url" },
        { name: "Meta Back-End Developer", desc: "Full mastery of server architecture, complex API design, and databases, certified by Meta.", img: "/img/meta-back-end-developer-certificate.png", credly: "https://www.credly.com/badges/56e8bb33-defc-4709-a5e9-b7b9adf9e887/public_url" },
        { name: "IBM Data Science Professional", desc: "Advanced Big Data engineering, Machine Learning, and Artificial Intelligence, certified by IBM.", img: "/img/ibm-data-science-professional-certificate.png", credly: "https://www.credly.com/badges/e4eab261-a2f7-47df-9d4f-8efdc0871321/public_url" }
      ]
    },
    about: {
      label: "About",
      title: "YOU CAN COUNT",
      titleAccent: "ON US.",
      text:
        "Three passionate computer engineers in training, united to deliver digital services of flawless technical quality. We turn complexity into robust and secure solutions.",
      bullets: ["Elite security engineering", "Secure-by-design solutions", "24/7 availability"],
      quickContact: "Quick Contact",
    },
    facts: {
      items: [
        { label: "Years of Experience", value: "5", icon: "check" },
        { label: "Developers", value: "3", icon: "users-cog" },
        { label: "Happy Clients", value: "2", icon: "users" },
        { label: "Projects Delivered", value: "5", icon: "wrench" },
      ],
    },
    services: {
      label: "Our Services",
      title: "EXPLORE OUR",
      titleAccent: "EXPERTISE.",
      learnMore: "Learn more",
      items: [
        { title: "Web Development", desc: "Custom, secure, and high-performance web applications.", icon: "code", href: "/web" },
        { title: "Mobile Apps", desc: "Intuitive and stable native and hybrid iOS & Android apps.", icon: "mobile-alt", href: "/mobile" },
        { title: "AI & Custom Software", desc: "Artificial Intelligence integration and advanced business software.", icon: "desktop", href: "/desktop" },
        { title: "Audit & Cybersecurity", desc: "Vulnerability audits, Pentesting, and secure infrastructure compliance.", icon: "shield-halved", href: "/cybersecurity" },
      ],
    },
    booking: {
      title: "READY TO",
      titleAccent: "TAKE OFF?",
      body: "Leave your details and we will contact you to discuss your next big secure project.",
      perks: ["Free consultation", "Tailored analysis"],
    },
    team: {
      label: "Our Team",
      title: "The Webworks",
      titleAccent: "Experts.",
      viewProfile: "View profile",
    },
  },
} as const;

export default async function Home() {
  const locale = await getLocale();
  const t = copy[locale];
  const teamMembers = getTeamMembers(locale);

  return (
    <div className="relative">
      {/* 1. Hero Section (Carousel Style) */}
      <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/img/hero-bg.png" 
            fill 
            className="object-cover" 
            alt="Hero Background" 
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <h5 className="text-primary font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 md:mb-6 animate-in fade-in slide-in-from-bottom duration-700 text-xs md:text-sm">{t.hero.tag}</h5>
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white mb-8 md:mb-10 leading-[1.1] tracking-tighter animate-in fade-in slide-in-from-bottom duration-1000 delay-200">
              {t.hero.title} <br /> <span className="gradient-text">{t.hero.titleAccent}</span>
            </h1>
            <p className="text-lg md:text-xl text-white/70 mb-10 md:mb-12 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom duration-1000 delay-500">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6 animate-in fade-in slide-in-from-bottom duration-1000 delay-700 w-full sm:w-auto">
              <Link href={`/${locale}/booking`} className="w-full sm:w-auto bg-primary text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-transform shadow-2xl shadow-primary/40 text-center text-xs md:text-base">
                {t.hero.primaryCta}
              </Link>
              <Link href={`/${locale}/service`} className="w-full sm:w-auto bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-black uppercase tracking-widest hover:bg-white/20 transition-all text-center text-xs md:text-base">
                {t.hero.secondaryCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Service Top Items (3 Cards) */}
      <section className="relative z-20 -mt-16 md:-mt-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {t.serviceTop.items.map((item, idx) => (
              <div key={idx} className="group relative overflow-hidden rounded-[2.5rem] bg-white shadow-2xl hover:-translate-y-4 transition-all duration-500 border border-gray-100">
                <div className="h-64 relative overflow-hidden">
                  <Image 
                    src={item.img} 
                    alt={item.title} 
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700" 
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                    priority={item.priority}
                  />
                </div>
                <div className="p-8 flex items-center justify-between">
                  <h3 className="text-xl font-black uppercase tracking-tight">{item.title}</h3>
                  <Link href={`/${locale}/service`} className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                    <i className="fa fa-arrow-right"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2.5 Certifications Section */}
      <section className="py-16 md:py-24 bg-gray-50/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-20">
            <h6 className="text-primary font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 text-xs md:text-sm">{t.certs.label}</h6>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black leading-tight md:leading-none tracking-tighter uppercase">{t.certs.title} <br /> <span className="gradient-text">{t.certs.titleAccent}</span></h2>
            <p className="mt-6 text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">{t.certs.desc}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {t.certs.items.map((cert, idx) => (
              <a 
                key={idx} 
                href={cert.credly} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group bg-white p-8 md:p-10 rounded-[2rem] md:rounded-[3rem] shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col items-center text-center hover:-translate-y-4"
              >
                <div className="w-32 h-32 md:w-40 md:h-40 relative mb-6 md:mb-8 group-hover:scale-105 transition-transform duration-500">
                  <Image 
                    src={cert.img} 
                    alt={cert.name} 
                    fill 
                    className="object-contain"
                    sizes="(max-width: 768px) 150px, 200px"
                  />
                </div>
                <h3 className="text-xl md:text-2xl font-black mb-4 uppercase tracking-tighter group-hover:text-primary transition-colors">{cert.name}</h3>
                <p className="text-sm md:text-base text-foreground/80 leading-relaxed mb-6 flex-grow">{cert.desc}</p>
                <div className="text-primary font-black uppercase tracking-widest text-[10px] md:text-xs inline-flex items-center space-x-2">
                  <span>{t.certs.verify}</span> <i className="fa fa-external-link-alt group-hover:translate-x-1 transition-transform"></i>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About Section */}
      <section className="py-16 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12 md:gap-20">
            <div className="lg:w-1/2 relative w-full aspect-video lg:aspect-auto h-[300px] md:h-[500px]">
              <div className="relative z-10 rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl w-full h-full">
                <Image 
                  src="/img/web-design-header.jpg" 
                  alt="About Webworks" 
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-48 h-48 md:w-64 md:h-64 bg-primary/20 rounded-full blur-3xl -z-0" />
            </div>
            <div className="lg:w-1/2">
              <h6 className="text-primary font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 text-xs md:text-sm">{t.about.label}</h6>
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-6 md:mb-8 leading-tight md:leading-none tracking-tighter">{t.about.title} <br /> <span className="gradient-text">{t.about.titleAccent}</span></h2>
              <p className="text-lg md:text-xl text-foreground/80 mb-8 md:mb-10 leading-relaxed">{t.about.text}</p>
              <div className="space-y-6 mb-12">
                {t.about.bullets.map((text, i) => (
                  <div key={i} className="flex items-center space-x-4">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center">
                      <i className="fa fa-check text-primary text-xs"></i>
                    </div>
                    <span className="font-bold text-lg">{text}</span>
                  </div>
                ))}
              </div>
              <div className="bg-primary p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] flex items-center space-x-4 md:space-x-6 shadow-xl shadow-primary/30">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-xl md:rounded-2xl flex items-center justify-center text-primary text-xl md:text-3xl flex-shrink-0">
                  <i className="fa fa-phone-alt"></i>
                </div>
                <div>
                  <p className="text-white/70 font-bold uppercase tracking-widest text-[10px] md:text-sm mb-1">{t.about.quickContact}</p>
                  <a href="tel:+21269372603" className="text-white text-xl md:text-2xl font-black">+212 6 69 37 26 03</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Facts Section */}
      <section className="py-16 md:py-24 bg-black text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {t.facts.items.map((fact, idx) => (
              <div key={idx} className="text-center group">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-primary/20 rounded-xl md:rounded-2xl flex items-center justify-center text-primary text-xl md:text-2xl mx-auto mb-4 md:mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  <i className={`fa fa-${fact.icon}`}></i>
                </div>
                <div className="text-3xl md:text-5xl font-black mb-1 md:mb-2">{fact.value}</div>
                <div className="text-[10px] md:text-sm font-bold uppercase tracking-widest text-white/50">{fact.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Our Services (More) */}
      <section className="py-16 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-20">
            <h6 className="text-primary font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 text-xs md:text-sm">{t.services.label}</h6>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black leading-tight md:leading-none tracking-tighter">{t.services.title} <br /> <span className="gradient-text">{t.services.titleAccent}</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 mb-12 md:mb-20 max-w-5xl mx-auto">
            {t.services.items.map((service, idx) => (
              <div key={idx} className="bg-white p-8 md:p-10 rounded-[2rem] md:rounded-[3rem] shadow-xl hover:shadow-2xl transition-all group border border-gray-100">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-gray-50 rounded-xl md:rounded-2xl flex items-center justify-center mb-6 md:mb-8 group-hover:bg-primary group-hover:text-white transition-all">
                  <i className={`fa fa-${service.icon} text-lg md:text-xl`}></i>
                </div>
                <h3 className="text-xl md:text-2xl font-black mb-4 uppercase tracking-tighter">{service.title}</h3>
                <p className="text-sm md:text-base text-foreground/80 mb-6 md:mb-8 leading-relaxed">{service.desc}</p>
                <Link href={`/${locale}${service.href}`} className="text-primary font-black uppercase tracking-widest text-[10px] md:text-xs inline-flex items-center group-hover:translate-x-2 transition-transform">
                  {t.services.learnMore} <i className="fa fa-arrow-right ml-2"></i>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Booking (Contact Form) */}
      <section className="py-16 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-black rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-24 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-primary/20 rounded-full -mr-32 -mt-32 md:-mr-48 md:-mt-48 blur-[80px] md:blur-[100px]" />
            <div className="flex flex-col lg:flex-row items-center gap-12 md:gap-20 relative z-10">
              <div className="lg:w-1/2 w-full text-center lg:text-left">
                <h2 className="text-white text-4xl md:text-7xl font-black leading-tight md:leading-none tracking-tighter mb-6 md:mb-8 uppercase">{t.booking.title} <br /> <span className="text-primary">{t.booking.titleAccent}</span></h2>
                <p className="text-white/60 text-lg md:text-xl leading-relaxed mb-8 md:mb-10">{t.booking.body}</p>
                <div className="space-y-4 md:space-y-6 flex flex-col items-center lg:items-start">
                  {t.booking.perks.map((perk) => (
                    <div key={perk} className="flex items-center space-x-4 text-white text-sm md:text-base">
                      <i className="fa fa-check text-primary"></i>
                      <span className="font-bold">{perk}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:w-1/2 w-full">
                <HomeBookingForm locale={locale} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Team Section */}
      <section className="py-16 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 md:mb-24">
            <h6 className="text-primary font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 text-xs md:text-sm">{t.team.label}</h6>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black leading-tight md:leading-none tracking-tighter uppercase">{t.team.title} <br /> <span className="gradient-text">{t.team.titleAccent}</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="group text-center">
                <Link href={`/${locale}/team/${member.slug}`} className="block">
                  <div className="relative mb-8 md:mb-10 inline-block">
                    <div className="w-64 h-64 md:w-72 md:h-72 rounded-[3rem] md:rounded-[4rem] overflow-hidden shadow-2xl group-hover:scale-105 transition-transform duration-500 mx-auto relative">
                      <Image 
                        src={member.img} 
                        alt={member.name} 
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 300px"
                        priority={idx === 0}
                      />
                    </div>
                    <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 bg-primary text-white p-4 md:p-5 rounded-2xl md:rounded-3xl shadow-xl z-10">
                      <i className="fa fa-terminal text-xl md:text-2xl"></i>
                    </div>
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
                    {t.team.viewProfile} <i className="fa fa-arrow-right ml-2 text-[8px]"></i>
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
