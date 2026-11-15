"use client";

import { useState } from "react";
import Link from "next/link";

export default function ContactClient() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
      type: "Contact Général",
      locale: "fr",
    };

    try {
      const res = await fetch("/api/send", {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Erreur lors de l'envoi");
      }
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }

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
                  <span>{"//"} COORDONNÉES_OFFICIELLES</span>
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
              <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-slate-200/80">
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100">
                  <span className="font-mono text-[11px] text-primary font-bold uppercase tracking-wider">
                    Envoyer un message à notre équipe
                  </span>
                </div>

                {sent ? (
                  <div className="text-center py-12 md:py-16 animate-in fade-in zoom-in duration-500">
                    <div className="w-16 h-16 bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl">
                      <i className="fa fa-check"></i>
                    </div>
                    <div className="font-mono text-xs uppercase tracking-widest text-emerald-600 font-bold mb-2">
                      {"//"} MESSAGE_TRANSMIS
                    </div>
                    <h3 className="text-2xl font-black mb-3 uppercase tracking-tight text-slate-900">Message Envoyé !</h3>
                    <p className="text-slate-600 font-medium mb-8 text-sm md:text-base max-w-sm mx-auto">
                      Merci pour votre message. Nos ingénieurs vous recontacteront dans les plus brefs délais.
                    </p>
                    <button 
                      onClick={() => setSent(false)} 
                      className="text-primary font-black uppercase tracking-widest text-xs underline"
                    >
                      Envoyer un autre message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-1.5 font-semibold">
                          Nom complet *
                        </label>
                        <input 
                          name="name" 
                          required 
                          type="text" 
                          placeholder="Votre Nom" 
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium text-sm text-slate-800" 
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-1.5 font-semibold">
                          Adresse email *
                        </label>
                        <input 
                          name="email" 
                          required 
                          type="email" 
                          placeholder="votre@email.com" 
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium text-sm text-slate-800" 
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-1.5 font-semibold">
                        Sujet de votre demande
                      </label>
                      <input 
                        name="subject" 
                        type="text" 
                        placeholder="Objet de la prise de contact" 
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium text-sm text-slate-800" 
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-1.5 font-semibold">
                        Votre message *
                      </label>
                      <textarea 
                        name="message" 
                        required 
                        rows={5} 
                        placeholder="Détaillez vos besoins ou interrogations..." 
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium resize-none text-sm text-slate-800"
                      ></textarea>
                    </div>

                    {error && (
                      <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-600 font-mono text-xs">
                        [ERREUR]: {error}
                      </div>
                    )}

                    <button 
                      disabled={loading}
                      type="submit"
                      className="bg-primary hover:bg-primary-dark text-white px-8 py-3.5 rounded-xl font-black uppercase tracking-widest transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 active:scale-98 w-full md:w-auto disabled:opacity-50 text-xs flex items-center justify-center space-x-2"
                    >
                      {loading ? (
                        <>
                          <i className="fa fa-spinner fa-spin text-xs"></i>
                          <span>Transmission...</span>
                        </>
                      ) : (
                        <>
                          <span>Envoyer le Message</span>
                          <i className="fa fa-arrow-right text-xs"></i>
                        </>
                      )}
                    </button>

                    <p className="text-[11px] text-slate-500 leading-relaxed pt-1">
                      Vos informations restent strictement confidentielles (Loi 09-08 / CNDP) et servent uniquement à traiter votre demande.{" "}
                      <Link href="/mentions-legales" className="text-primary hover:underline font-semibold">
                        En savoir plus
                      </Link>
                      .
                    </p>
                  </form>
                )}
              </div>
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
