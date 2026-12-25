"use client";

import Link from "next/link";
import ProjectWizardForm from "@/components/ProjectWizardForm";

export default function ContactClient() {
  return (
    <div className="pt-28 md:pt-32">
      {/* 1. Page Header */}
      <section className="bg-[#070b14] text-white py-16 md:py-24 mb-12 md:mb-16 relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 digital-grid-dark opacity-60 pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-primary/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary font-mono text-xs font-semibold mb-4">
            <span>CASABLANCA • RÉPONSE SOUS 24H OUVRÉES</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter mb-4 text-white">
            Contactez <span className="gradient-text">Nous.</span>
          </h1>

          <nav className="flex justify-center items-center space-x-3 text-xs font-mono uppercase tracking-widest text-white/50">
            <Link href="/" className="hover:text-primary transition-colors">Accueil</Link>
            <span>/</span>
            <span className="text-primary font-bold">Contact</span>
          </nav>
        </div>
      </section>

      {/* 2. Contact Grid */}
      <section className="pb-16 md:pb-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-12 md:gap-16">
            <div className="lg:w-1/3 space-y-8">
              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/80">
                <div className="inline-flex items-center space-x-2 font-mono text-xs text-primary font-bold mb-6">
                  <span>COORDONNÉES OFFICIELLES</span>
                </div>

                <div className="space-y-6">
                  {[
                    { icon: "map-marker-alt", label: "Siège Social", value: "Maarif, Casablanca, Maroc", detail: "Présence internationale" },
                    { icon: "phone-alt", label: "Ligne Directe", value: "+212 6 69 37 26 03", detail: "Lun - Sam : 08h30 - 19h00" },
                    { icon: "envelope", label: "Courriel Professionnel", value: "contact@webworks-co.dev", detail: "Réponse sous 24h ouvrées" }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-white border border-slate-200 rounded-xl flex items-center justify-center shrink-0 text-primary shadow-xs">
                        <i className={`fa fa-${item.icon} text-sm`}></i>
                      </div>
                      <div>
                        <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-0.5">{item.label}</div>
                        {item.icon === "envelope" ? (
                          <div
                            className="text-sm md:text-base font-black text-slate-900 font-mono"
                            dangerouslySetInnerHTML={{ __html: `<!--email_off--><a href="mailto:${item.value}" class="hover:text-primary transition-colors">${item.value}</a><!--email_on-->` }}
                          />
                        ) : (
                          <div className="text-sm md:text-base font-black text-slate-900">{item.value}</div>
                        )}
                        <div className="text-[11px] text-slate-500 font-medium">{item.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-6 mt-6 border-t border-slate-200/60">
                  <a
                    href="https://wa.me/212669372603?text=Bonjour%20Webworks%2C%20je%20souhaite%20discuter%20d%27un%20projet"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 w-full py-3 rounded-xl bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:bg-[#20b858] transition-all"
                  >
                    <i className="fab fa-whatsapp text-sm"></i>
                    <span>Échanger sur WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:w-2/3">
              <ProjectWizardForm
                source="Page Contact"
                headerLabel="Contact rapide • En quelques clics"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Map Section */}
      <section className="h-[460px] w-full border-t border-slate-200 relative">
        <iframe
          title="Localisation de l'agence Webworks & Consulting à Casablanca"
          className="w-full h-full border-0"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.8463515438864!2d-7.640823724303761!3d33.58334467333644!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7d2948719f9d9%3A0x6b4f4972e2788e04!2sMaarif%2C%20Casablanca%2020250%2C%20Morocco!5e0!3m2!1sen!2sfr!4v1714896000000!5m2!1sen!2sfr"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </div>
  );
}
