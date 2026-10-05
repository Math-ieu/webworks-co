"use client";

import { useState } from "react";

export default function HomeBookingForm() {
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
      type: "Demande depuis Accueil",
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

  if (sent) {
    return (
      <div className="bg-white/95 backdrop-blur-xl p-8 md:p-10 rounded-3xl shadow-2xl text-center py-12 animate-in fade-in zoom-in duration-500 border border-white/20">
        <div className="w-16 h-16 bg-emerald-500/10 text-emerald-600 rounded-2xl border border-emerald-500/20 flex items-center justify-center mx-auto mb-6 text-2xl shadow-sm">
          <i className="fa fa-check"></i>
        </div>
        <div className="font-mono text-xs uppercase tracking-widest text-emerald-600 font-bold mb-2">
          {"//"} TRANSMISSION RÉUSSIE
        </div>
        <h3 className="text-xl md:text-2xl font-black mb-3 uppercase tracking-tight text-slate-900">Message Envoyé !</h3>
        <p className="text-slate-600 font-medium mb-8 text-sm md:text-base max-w-sm mx-auto">
          Merci pour votre confiance. Nos ingénieurs vous recontacteront sous 24h ouvrées.
        </p>
        <button 
          onClick={() => setSent(false)} 
          className="text-primary font-black uppercase tracking-widest text-xs hover:text-primary-dark underline inline-flex items-center space-x-1"
        >
          <span>Envoyer une autre demande</span>
          <i className="fa fa-arrow-right text-[10px]"></i>
        </button>
      </div>
    );
  }

  return (
    <div className="relative rounded-3xl bg-white/95 backdrop-blur-xl p-6 md:p-10 shadow-2xl border border-white/30">
      {/* Console Window Header */}
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
        <div className="flex items-center space-x-2">
          <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></div>
          <span className="font-mono text-[11px] text-slate-400 ml-2 font-medium">console://request-project</span>
        </div>
        <span className="font-mono text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
          TLS_ENCRYPTED
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-1.5 font-semibold">
            Nom complet *
          </label>
          <input 
            name="name"
            required
            type="text" 
            placeholder="Ex: Sarah Benjelloun"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 px-4 outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium text-sm text-slate-800 placeholder:text-slate-400" 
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
            placeholder="sarah@entreprise.com"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 px-4 outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium text-sm text-slate-800 placeholder:text-slate-400" 
          />
        </div>

        <div>
          <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-1.5 font-semibold">
            Objet de la mission *
          </label>
          <input 
            name="subject"
            required
            type="text" 
            placeholder="Ex: Refonte SaaS, Application Mobile, Audit Cyber..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 px-4 outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium text-sm text-slate-800 placeholder:text-slate-400" 
          />
        </div>

        <div>
          <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-1.5 font-semibold">
            Détails de votre besoin *
          </label>
          <textarea 
            name="message"
            required
            rows={4} 
            placeholder="Décrivez les objectifs, contraintes techniques et délais estimés de votre projet..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 px-4 outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium resize-none text-sm text-slate-800 placeholder:text-slate-400"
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
          className="w-full bg-primary hover:bg-primary-dark text-white py-4 rounded-xl font-black uppercase tracking-widest transition-all shadow-xl shadow-primary/25 hover:shadow-primary/40 active:scale-98 text-xs disabled:opacity-50 flex items-center justify-center space-x-2"
        >
          {loading ? (
            <>
              <i className="fa fa-spinner fa-spin text-xs"></i>
              <span>Transmission en cours...</span>
            </>
          ) : (
            <>
              <span>Transmettre la demande de projet</span>
              <i className="fa fa-arrow-right text-xs"></i>
            </>
          )}
        </button>
      </form>
    </div>
  );
}

