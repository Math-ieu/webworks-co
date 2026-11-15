import Link from "next/link";
import Image from "next/image";
import HomeBookingForm from "@/components/HomeBookingForm";
import FaqSection from "@/components/FaqSection";
import { defaultFaqs } from "@/data/faqs";
import JsonLd, { getFAQSchema } from "@/components/JsonLd";
import { getTeamMembers } from "@/data/team";
import { KEY_COMMITMENTS, TRUST_GUARANTEES, WORK_METHOD_STEPS } from "@/data/company";
import { guides } from "@/data/guides";

const certItems = [
  {
    code: "CISCO-CYBER-OPS",
    name: "Cisco CyberOps Associate",
    desc: "Expertise validée par Cisco en surveillance de sécurité active, analyse de menaces et réponse aux incidents cyber.",
    img: "/img/cyberops-associate.png",
    credly: "https://www.credly.com/badges/824d958f-1cd9-4921-85e7-4bf5d23c8b1b/public_url",
  },
  {
    code: "META-BACKEND-PRO",
    name: "Meta Back-End Developer",
    desc: "Maîtrise complète de l'architecture serveur, de la conception d'APIs complexes et de la gestion de bases de données par Meta.",
    img: "/img/meta-back-end-developer-certificate.png",
    credly: "https://www.credly.com/badges/56e8bb33-defc-4709-a5e9-b7b9adf9e887/public_url",
  },
  {
    code: "IBM-DATA-AI",
    name: "IBM Data Science Professional",
    desc: "Ingénierie avancée des données de masse (Big Data), Machine Learning et Intelligence Artificielle certifiée par IBM.",
    img: "/img/ibm-data-science-professional-certificate.png",
    credly: "https://www.credly.com/badges/e4eab261-a2f7-47df-9d4f-8efdc0871321/public_url",
  },
];

const serviceTopItems = [
  {
    id: "01",
    tag: "SITES & E-COMMERCE CMI",
    title: "Développement Web",
    desc: "Sites vitrines rapides, boutiques en ligne (CMI / Stripe) et plateformes SaaS pensés pour convertir.",
    icon: "code",
    href: "/developpement-web",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    priority: true,
  },
  {
    id: "02",
    tag: "IOS & ANDROID",
    title: "Applications Mobiles",
    desc: "Apps iOS & Android fluides, mode hors-ligne et publication complète sur App Store et Google Play.",
    icon: "mobile-screen-button",
    href: "/developpement-mobile",
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
    priority: false,
  },
  {
    id: "03",
    tag: "IA & OUTILS MÉTIERS",
    title: "IA & Logiciels Métiers",
    desc: "Automatisation des tâches, assistants IA privés sur vos données et CRM/ERP sur mesure.",
    icon: "brain",
    href: "/logiciel-sur-mesure",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    priority: false,
  },
];

const servicesList = [
  {
    tag: "WEB & E-COMMERCE",
    stack: "Next.js • React • TypeScript • Paiement CMI & Stripe",
    title: "Développement Web",
    desc: "Sites d'entreprise optimisés pour Google, boutiques e-commerce avec paiement marocain CMI et plateformes web rapides.",
    icon: "code",
    href: "/developpement-web",
  },
  {
    tag: "IOS & ANDROID",
    stack: "React Native • Flutter • App Store • Google Play",
    title: "Applications Mobiles",
    desc: "Applications mobiles multiplateformes robustes, connectées à vos outils et publiées clé en main sur les stores.",
    icon: "mobile-screen-button",
    href: "/developpement-mobile",
  },
  {
    tag: "IA & AUTOMATISATION",
    stack: "Python • LLM & RAG Privé • Tableaux de bord BI",
    title: "IA & Logiciels Métiers",
    desc: "Logiciels de gestion sur mesure et agents IA sécurisés pour automatiser vos devis, factures et suivis clients.",
    icon: "brain",
    href: "/logiciel-sur-mesure",
  },
  {
    tag: "SÉCURITÉ & CONFORMITÉ",
    stack: "Audits OWASP • Pentest • Conformité Loi 09-08 & DGSSI",
    title: "Audit & Cybersécurité",
    desc: "Tests d'intrusion, sécurisation de code source et mise en conformité pour protéger vos données et celles de vos clients.",
    icon: "shield-halved",
    href: "/cybersecurite",
  },
];

export default function Home() {
  const teamMembers = getTeamMembers();

  return (
    <div className="relative">
      {/* 1. Hero Section */}
      <section className="relative min-h-[92vh] flex items-center justify-center text-center overflow-hidden pt-28 pb-32">
        {/* Background Layer with Dark Cyber Theme and Digital Grid */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1920&q=80" 
            fill 
            className="object-cover opacity-25" 
            alt="Agence de développement web et cybersécurité à Casablanca" 
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070b14]/95 via-[#070b14]/90 to-[#070b14]" />
          <div className="absolute inset-0 digital-grid-dark opacity-70 pointer-events-none" />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            {/* Agency Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-primary text-xs font-semibold tracking-wider mb-6 backdrop-blur-md animate-in fade-in slide-in-from-bottom duration-500">
              <span className="text-primary font-bold uppercase tracking-widest text-[11px]">Agence Web, Logiciels &amp; Cybersécurité • Casablanca</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-6 md:mb-8 leading-[1.08] tracking-tighter [text-wrap:balance] animate-in fade-in slide-in-from-bottom duration-700 delay-150">
              SITES WEB, APPS &amp; LOGICIELS <br />
              <span className="gradient-text">SÉCURISÉS AU MAROC.</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-white/75 mb-10 md:mb-12 max-w-2xl mx-auto leading-relaxed [text-wrap:balance] animate-in fade-in slide-in-from-bottom duration-700 delay-300">
              3 ingénieurs diplômés d&apos;État à Casablanca vous accompagnent de l&apos;idée à la mise en ligne : sites Next.js rapides, e-commerce avec paiement CMI, applications mobiles et sécurisation de vos données.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 animate-in fade-in slide-in-from-bottom duration-700 delay-500 w-full sm:w-auto">
              <Link
                href="/reservation"
                className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-white px-8 md:px-10 py-4 rounded-full font-black uppercase tracking-widest transition-all shadow-2xl shadow-primary/40 hover:shadow-primary/60 active:scale-95 text-center text-xs md:text-sm inline-flex items-center justify-center space-x-2"
              >
                <span>Demander un devis gratuit</span>
                <i className="fa fa-arrow-right text-xs" aria-hidden="true"></i>
              </Link>
              <Link
                href="/services"
                className="w-full sm:w-auto bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/15 text-white px-8 md:px-10 py-4 rounded-full font-black uppercase tracking-widest hover:border-white/30 transition-all text-center text-xs md:text-sm"
              >
                Voir nos tarifs &amp; services
              </Link>
            </div>

            {/* Bottom Digital Indicators */}
            <div className="pt-10 md:pt-14 flex flex-wrap items-center justify-center gap-4 sm:gap-8 font-mono text-[11px] text-white/60 uppercase tracking-wider border-t border-white/10 mt-10 md:mt-14 animate-in fade-in duration-1000 delay-700">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                CASABLANCA • RABAT • MAROC
              </span>
              <span className="hidden sm:inline text-white/20">•</span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                PAIEMENT CMI &amp; STRIPE
              </span>
              <span className="hidden sm:inline text-white/20">•</span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                100% CODE CÉDÉ AU CLIENT
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Service Top Items (3 Bento Cards) */}
      <section className="relative z-20 -mt-16 md:-mt-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {serviceTopItems.map((item) => (
              <div
                key={item.id}
                className="group relative rounded-3xl bg-white/95 backdrop-blur-xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-slate-200/80 overflow-hidden hover:-translate-y-2"
              >
                {/* Visual Header */}
                <div className="h-56 relative overflow-hidden bg-slate-900">
                  <Image 
                    src={item.img} 
                    alt={item.title} 
                    fill
                    className="object-cover opacity-85 transition-opacity duration-300 group-hover:opacity-95" 
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                    priority={item.priority}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  
                  {/* Digital Badge in Image */}
                  <div className="absolute top-4 left-4 flex items-center space-x-2 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 font-mono text-[10px] text-white">
                    <span className="text-primary font-bold">[{item.id}]</span>
                    <span>{item.tag}</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 md:p-8 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="text-lg md:text-xl font-black uppercase tracking-tight text-slate-900 mb-1 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs md:text-sm text-slate-500 font-normal leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <Link 
                    href={item.href} 
                    aria-label={`En savoir plus sur notre service de ${item.title}`}
                    className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-primary group-hover:text-white transition-all shrink-0 shadow-sm"
                  >
                    <i className="fa fa-arrow-right text-xs" aria-hidden="true"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2.5 Certifications Section */}
      <section className="py-20 md:py-28 bg-slate-50/70 digital-grid relative border-b border-slate-200/60">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-14 md:mb-20 max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs font-semibold mb-4">
              <span>COMPÉTENCES VÉRIFIABLES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black leading-tight tracking-tighter uppercase text-slate-900">
              DES CERTIFICATIONS <br />
              <span className="gradient-text">VÉRIFIABLES EN LIGNE.</span>
            </h2>
            <p className="mt-4 text-base md:text-lg text-slate-600 leading-relaxed [text-wrap:balance]">
              Chaque badge ci-dessous est authentifié publiquement sur Credly (Cisco, Meta, IBM) pour garantir notre maîtrise technique avant même de démarrer votre projet.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {certItems.map((cert, idx) => (
              <a 
                key={idx} 
                href={cert.credly} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group bg-white p-6 md:p-8 rounded-3xl shadow-md hover:shadow-xl transition-all duration-300 border border-slate-200/80 hover:border-primary/50 flex flex-col items-center text-center hover:-translate-y-1 relative"
              >
                {/* Tech Code Marker */}
                <div className="w-full flex justify-between items-center mb-4 pb-3 border-b border-slate-100 font-mono text-[10px] text-slate-400">
                  <span className="font-bold text-primary">[{cert.code}]</span>
                  <span className="text-emerald-600 font-semibold flex items-center">
                    <i className="fa fa-circle-check text-[10px] mr-1"></i> ACCRÉDITÉ
                  </span>
                </div>

                <div className="w-28 h-28 md:w-36 md:h-36 relative mb-6">
                  <Image 
                    src={cert.img} 
                    alt={cert.name} 
                    fill 
                    className="object-contain"
                    sizes="(max-width: 768px) 120px, 150px"
                  />
                </div>

                <h3 className="text-lg md:text-xl font-black mb-3 uppercase tracking-tight text-slate-900 group-hover:text-primary transition-colors">
                  {cert.name}
                </h3>
                <p className="text-xs md:text-sm text-slate-600 leading-relaxed mb-6 flex-grow">
                  {cert.desc}
                </p>

                <div className="text-primary font-mono font-bold uppercase tracking-widest text-[11px] inline-flex items-center space-x-1.5 group-hover:text-primary-dark">
                  <span>Vérifier sur Credly</span>
                  <i className="fa fa-external-link-alt text-[10px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"></i>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About Section */}
      <section className="py-20 md:py-32 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12 md:gap-16">
            {/* Visual with Tech Coordinates */}
            <div className="lg:w-1/2 relative w-full h-[340px] md:h-[480px]">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl w-full h-full border border-slate-200">
                <Image 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80" 
                  alt="Équipe d'ingénieurs Webworks" 
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                
                {/* Location Badge */}
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-white/10 font-mono text-[11px] text-white/80">
                  <span>MAARIF, CASABLANCA • RENDEZ-VOUS EN PRÉSENTIEL OU VISIO</span>
                </div>
              </div>
              <div className="absolute -bottom-8 -right-8 w-56 h-56 bg-primary/15 rounded-full blur-3xl -z-0" />
            </div>

            {/* About Content */}
            <div className="lg:w-1/2">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs font-semibold mb-4">
                <span>POURQUOI TRAVAILLER AVEC NOUS</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-6 leading-tight tracking-tighter text-slate-900 uppercase">
                DES ENGAGEMENTS <br />
                <span className="gradient-text">CLAIRS &amp; VÉRIFIABLES.</span>
              </h2>
              <p className="text-base md:text-lg text-slate-600 mb-8 leading-relaxed">
                Pas de sous-traitance opaque ni de promesses exagérées : vous échangez directement avec les 3 ingénieurs qui conçoivent, développent et sécurisent votre projet à Casablanca.
              </p>

              {/* Trust Guarantees */}
              <div className="space-y-3.5 mb-10">
                {TRUST_GUARANTEES.map((item, i) => (
                  <div key={i} className="flex items-start space-x-3.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200/60">
                    <div className="w-6 h-6 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0 mt-0.5">
                      <i className="fa fa-check text-[10px]"></i>
                    </div>
                    <span className="text-sm font-semibold text-slate-800">{item}</span>
                  </div>
                ))}
              </div>

              {/* Quick Contact Card */}
              <div className="bg-primary p-5 md:p-6 rounded-2xl flex items-center space-x-4 shadow-lg shadow-primary/20 text-white">
                <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center text-white text-xl shrink-0">
                  <i className="fa fa-phone-alt" aria-hidden="true"></i>
                </div>
                <div>
                  <p className="text-white/80 font-mono text-[10px] uppercase tracking-widest font-semibold">
                    Ligne Directe Ingénierie
                  </p>
                  <a
                    href="tel:+212669372603"
                    className="text-white text-xl md:text-2xl font-black font-mono tracking-tight hover:underline"
                  >
                    +212 6 69 37 26 03
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Verifiable Commitments Section */}
      <section className="py-20 md:py-24 bg-[#070b14] text-white relative overflow-hidden">
        {/* Glow Lines Top & Bottom */}
        <div className="h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="absolute inset-0 digital-dots-dark opacity-40 pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 relative z-10 py-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 max-w-5xl mx-auto">
            {KEY_COMMITMENTS.map((fact, idx) => (
              <div key={idx} className="text-center group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/40 transition-all">
                <div className="font-mono text-[10px] text-primary mb-3 font-semibold">
                  {fact.tag}
                </div>
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary text-xl mx-auto mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <i className={`fa fa-${fact.icon}`}></i>
                </div>
                <div className="text-4xl md:text-5xl font-black mb-1 font-mono tracking-tight text-white">
                  {fact.value}
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-white mb-2">
                  {fact.label}
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                  {fact.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      </section>

      {/* 4.5 Method in 4 Steps */}
      <section className="py-20 md:py-24 bg-white border-b border-slate-200/60">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-14 max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs font-semibold mb-4">
              <span>MÉTHODE DE COLLABORATION</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tighter text-slate-900 uppercase">
              Comment se déroule <br />
              <span className="gradient-text">Votre Projet.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {WORK_METHOD_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-6 md:p-7 rounded-3xl bg-slate-50 border border-slate-200/80 hover:border-primary/40 hover:bg-white hover:shadow-lg transition-all"
              >
                <div className="text-primary font-mono font-black text-2xl mb-3">{item.step}</div>
                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-2">
                  {item.title}
                </h3>
                <p className="text-xs md:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Our Services */}
      <section className="py-20 md:py-32 bg-slate-50/80 digital-grid">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-14 md:mb-20 max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs font-semibold mb-4">
              <span>NOS EXPERTISES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black leading-tight tracking-tighter text-slate-900 uppercase">
              NOS SERVICES ET <br />
              <span className="gradient-text">TARIFS TRANSPARENTS.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12 max-w-5xl mx-auto">
            {servicesList.map((service, idx) => (
              <div 
                key={idx} 
                className="bg-white p-8 md:p-10 rounded-3xl shadow-md hover:shadow-xl transition-all group border border-slate-200/80 hover:border-primary/40 relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-700 group-hover:bg-primary group-hover:text-white transition-colors">
                      <i className={`fa fa-${service.icon} text-lg`}></i>
                    </div>
                    <span className="font-mono text-[10px] text-slate-400">
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-black mb-2 uppercase tracking-tight text-slate-900 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <div className="font-mono text-[11px] text-primary font-semibold mb-4">
                    {service.stack}
                  </div>
                  <p className="text-xs md:text-sm text-slate-600 mb-6 leading-relaxed">
                    {service.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <Link 
                    href={service.href} 
                    aria-label={`En savoir plus sur le service ${service.title}`}
                    className="text-primary font-mono font-bold uppercase tracking-wider text-xs inline-flex items-center group-hover:text-primary-dark"
                  >
                    <span>Consulter le détail</span>
                    <i className="fa fa-arrow-right ml-2 text-[10px] group-hover:translate-x-1 transition-transform" aria-hidden="true"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Booking (Contact Form) */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-[#070b14] rounded-3xl md:rounded-[3rem] p-8 md:p-16 lg:p-20 relative overflow-hidden border border-white/10 shadow-2xl">
            <div className="absolute top-0 right-0 w-80 h-80 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute inset-0 digital-grid-dark opacity-30 pointer-events-none" />

            <div className="flex flex-col lg:flex-row items-center gap-12 md:gap-16 relative z-10">
              <div className="lg:w-1/2 w-full text-center lg:text-left">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary font-mono text-xs font-semibold mb-6">
                  <span>DISPONIBILITÉ IMMÉDIATE</span>
                </div>
                <h2 className="text-white text-4xl sm:text-5xl md:text-7xl font-black leading-tight tracking-tighter mb-6 uppercase">
                  PRÊT À <br />
                  <span className="text-primary">DÉCOLLER ?</span>
                </h2>
                <p className="text-white/70 text-base md:text-lg leading-relaxed mb-8 max-w-lg">
                  Transmettez-nous les détails de votre besoin. Nos ingénieurs analysent votre cahier des charges et reviennent vers vous avec une proposition technique adaptée.
                </p>

                <div className="space-y-4 flex flex-col items-center lg:items-start font-medium">
                  {[
                    "Consultation technique préliminaire offerte",
                    "Audit d'architecture et recommandations sur-mesure",
                    "Garantie de confidentialité et engagement de sécurité",
                  ].map((perk) => (
                    <div key={perk} className="flex items-center space-x-3 text-white/90 text-xs sm:text-sm">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                        <i className="fa fa-check text-[10px]"></i>
                      </div>
                      <span>{perk}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:w-1/2 w-full">
                <HomeBookingForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Team Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 md:mb-24 max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs font-semibold mb-4">
              <span>INGÉNIEURS DIPLÔMÉS D&apos;ÉTAT</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black leading-tight tracking-tighter uppercase text-slate-900">
              Vos Interlocuteurs <br />
              <span className="gradient-text">Directs.</span>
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
                        priority={idx === 0}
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

      {/* 7.5 Guides & Ressources Maroc */}
      <section className="py-20 md:py-24 bg-white border-t border-slate-200/60">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 max-w-6xl mx-auto">
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs font-semibold mb-4">
                <span>GUIDES PRATIQUES MAROC</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter uppercase text-slate-900">
                Préparez votre <span className="gradient-text">Projet Digital.</span>
              </h2>
            </div>
            <Link
              href="/guides"
              className="text-primary font-bold text-xs uppercase tracking-wider inline-flex items-center hover:text-primary-dark shrink-0"
            >
              <span>Voir tous les guides</span>
              <i className="fa fa-arrow-right ml-2 text-[10px]" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {guides.slice(0, 3).map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="group p-6 rounded-3xl bg-slate-50 hover:bg-white border border-slate-200/80 hover:border-primary/40 hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-mono font-bold text-primary block mb-3">
                    {guide.category} • {guide.readingTime}
                  </span>
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-primary transition-colors leading-snug mb-3">
                    {guide.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {guide.description}
                  </p>
                </div>
                <span className="text-xs font-bold text-primary inline-flex items-center">
                  Lire l&apos;article <i className="fa fa-arrow-right ml-1.5 text-[10px] group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ Section (Maroc & International) */}
      <JsonLd data={getFAQSchema(defaultFaqs)} />
      <FaqSection />
    </div>
  );
}

