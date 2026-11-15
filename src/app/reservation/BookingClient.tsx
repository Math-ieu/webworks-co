"use client";

import { useState } from "react";
import Link from "next/link";

export default function BookingClient() {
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
      type: formData.get("service"),
      message: formData.get("message"),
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
            <span>PREMIER ÉCHANGE GRATUIT • DEVIS SOUS 24H</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter mb-4 text-white">
            Démarrer <span className="gradient-text">Votre Projet.</span>
          </h1>

          <nav className="flex justify-center items-center space-x-3 text-xs font-mono uppercase tracking-widest text-white/50">
            <Link href="/" className="hover:text-primary transition-colors">Accueil</Link>
            <span>/</span>
            <span className="text-primary font-bold">Réservation</span>
          </nav>
        </div>
      </section>

      {/* 2. Booking Section */}
      <section className="pb-16 md:pb-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-[#070b14] rounded-3xl md:rounded-[3rem] p-8 md:p-16 lg:p-20 relative overflow-hidden shadow-2xl border border-white/10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute inset-0 digital-grid-dark opacity-30 pointer-events-none" />

            <div className="flex flex-col lg:flex-row items-center gap-12 md:gap-16 relative z-10">
              <div className="lg:w-1/2">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary font-mono text-xs font-semibold mb-6">
                  <span>CADRAGE TECHNIQUE OFFERT</span>
                </div>
                <h2 className="text-white text-4xl sm:text-5xl md:text-6xl font-black leading-tight tracking-tighter mb-6 uppercase">
                  Planifions <br /> <span className="text-primary">Votre Devis.</span>
                </h2>
                <p className="text-white/70 text-base md:text-lg leading-relaxed mb-8">
                  Décrivez votre besoin ci-contre. Nos ingénieurs analysent votre projet et vous proposent un créneau d&apos;échange (visio ou Casablanca) ainsi qu&apos;une estimation sous 24h ouvrées.
                </p>

                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary text-xl shrink-0">
                    <i className="fa fa-phone-alt"></i>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-white/50 mb-0.5">
                      Ligne Directe
                    </div>
                    <a href="tel:+212669372603" className="text-xl md:text-2xl font-mono font-black text-white hover:underline">
                      +212 6 69 37 26 03
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:w-1/2 w-full">
                <div className="bg-white/95 backdrop-blur-xl p-6 md:p-10 rounded-3xl shadow-2xl border border-white/30">
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                    <span className="font-mono text-[11px] text-primary font-bold uppercase tracking-wider">
                      Demande de devis &amp; rendez-vous
                    </span>
                  </div>

                  {sent ? (
                    <div className="text-center py-10 md:py-12 animate-in fade-in zoom-in duration-500">
                      <div className="w-16 h-16 bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl">
                        <i className="fa fa-check"></i>
                      </div>
                      <div className="font-mono text-xs uppercase tracking-widest text-emerald-600 font-bold mb-2">
                        {"//"} RÉSERVATION_CONFIRMÉE
                      </div>
                      <h3 className="text-xl md:text-2xl font-black mb-3 uppercase tracking-tight text-slate-900">Demande Reçue !</h3>
                      <p className="text-slate-600 font-medium mb-8 text-sm md:text-base max-w-sm mx-auto">
                        Merci pour votre confiance. Nous reviendrons vers vous sous 24h pour caler le créneau.
                      </p>
                      <button 
                        onClick={() => setSent(false)} 
                        className="text-primary font-black uppercase tracking-widest text-xs underline"
                      >
                        Nouvelle réservation
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-1.5 font-semibold">
                            Nom *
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
                            Email *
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
                          Objet de la demande *
                        </label>
                        <input 
                          name="subject" 
                          required 
                          type="text" 
                          placeholder="Ex: Cadrage nouveau projet SaaS..." 
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium text-sm text-slate-800" 
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-1.5 font-semibold">
                          Service concerné *
                        </label>
                        <select 
                          name="service" 
                          required 
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium text-sm text-slate-800"
                        >
                          <option value="">Sélectionnez un domaine d&apos;expertise</option>
                          <option value="Développement Web">Développement Web (Site vitrine / E-commerce CMI / SaaS)</option>
                          <option value="Applications Mobiles">Applications Mobiles (iOS &amp; Android)</option>
                          <option value="IA & Logiciels Métiers">IA &amp; Logiciels Métiers (Automatisation / RAG / CRM)</option>
                          <option value="Audit & Cybersécurité">Audit &amp; Cybersécurité (Pentest / Loi 09-08 / OWASP)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-1.5 font-semibold">
                          Détails du projet *
                        </label>
                        <textarea 
                          name="message" 
                          required 
                          rows={4} 
                          placeholder="Décrivez vos contraintes, objectifs et délais estimés..." 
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
                        className="w-full bg-primary hover:bg-primary-dark text-white py-3.5 rounded-xl font-black uppercase tracking-widest transition-all shadow-xl shadow-primary/25 hover:shadow-primary/40 active:scale-98 disabled:opacity-50 text-xs flex items-center justify-center space-x-2"
                      >
                        {loading ? (
                          <>
                            <i className="fa fa-spinner fa-spin text-xs"></i>
                            <span>Traitement...</span>
                          </>
                        ) : (
                          <>
                            <span>Confirmer la Réservation</span>
                            <i className="fa fa-arrow-right text-xs"></i>
                          </>
                        )}
                      </button>

                      <p className="text-[11px] text-slate-500 leading-relaxed pt-1">
                        Traitement strictement confidentiel conforme à la Loi 09-08 (CNDP).{" "}
                        <Link href="/mentions-legales" className="text-primary hover:underline font-semibold">
                          Mentions légales &amp; confidentialité
                        </Link>
                        .
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
