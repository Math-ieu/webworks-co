"use client";

import { useState } from "react";
import Link from "next/link";

export default function Booking() {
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
      type: formData.get("service"),
      message: formData.get("message"),
    };

    try {
      const res = await fetch("/api/send", {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) throw new Error("Erreur lors de l'envoi");
      setSent(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="pt-40">
      {/* 1. Page Header */}
      <section className="bg-gray-50 py-24 mb-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">Réservez <br /> <span className="gradient-text">Votre Place.</span></h1>
          <nav className="flex justify-center space-x-4 text-sm font-bold uppercase tracking-widest text-foreground/40">
            <Link href="/" className="hover:text-primary transition-colors">Accueil</Link>
            <span>/</span>
            <span className="text-primary">Réservation</span>
          </nav>
        </div>
      </section>

      {/* 2. Booking Section */}
      <section className="pb-32">
        <div className="container mx-auto px-6">
          <div className="bg-black rounded-[4rem] p-12 md:p-24 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full -mr-48 -mt-48 blur-[100px]" />
            <div className="flex flex-col lg:flex-row items-center gap-20 relative z-10">
              <div className="lg:w-1/2">
                <h2 className="text-white text-5xl md:text-7xl font-black leading-none tracking-tighter mb-8 uppercase">Planifiez <br /> <span className="text-primary">Maintenant.</span></h2>
                <p className="text-white/60 text-xl leading-relaxed mb-10">
                  Remplissez le formulaire ci-dessous pour réserver une consultation ou une intervention technique. Notre équipe vous répondra en moins de 24h.
                </p>
                <div className="flex items-center space-x-6">
                  <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center text-primary text-2xl">
                    <i className="fa fa-phone-alt"></i>
                  </div>
                  <div className="text-white">
                    <div className="text-xs font-black uppercase tracking-widest text-white/40 mb-1">Appel Direct</div>
                    <div className="text-2xl font-black">06 69 37 26 03</div>
                  </div>
                </div>
              </div>
              <div className="lg:w-1/2 w-full">
                <div className="bg-white p-10 md:p-14 rounded-[3.5rem] shadow-2xl">
                  {sent ? (
                    <div className="text-center py-10 animate-in fade-in zoom-in duration-500">
                      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 text-3xl">
                        <i className="fa fa-check"></i>
                      </div>
                      <h3 className="text-2xl font-black mb-4 uppercase">Demande Reçue !</h3>
                      <p className="text-foreground/60 font-bold mb-8">Nous reviendrons vers vous très bientôt.</p>
                      <button onClick={() => setSent(false)} className="text-primary font-black uppercase tracking-widest text-xs underline">Nouvelle réservation</button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <input name="name" required type="text" placeholder="Nom" className="w-full bg-gray-50 border-none rounded-2xl py-5 px-8 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold" />
                        <input name="email" required type="email" placeholder="Email" className="w-full bg-gray-50 border-none rounded-2xl py-5 px-8 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold" />
                      </div>
                      <select name="service" required className="w-full bg-gray-50 border-none rounded-2xl py-5 px-8 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold appearance-none">
                        <option value="">Type de Service</option>
                        <option value="Web">Développement Web</option>
                        <option value="Mobile">Développement Mobile</option>
                        <option value="Desktop">Support Desktop</option>
                        <option value="Logiciel">Installation Logicielle</option>
                      </select>
                      <textarea name="message" required rows={4} placeholder="Détails de votre demande..." className="w-full bg-gray-50 border-none rounded-2xl py-5 px-8 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold resize-none"></textarea>
                      {error && <p className="text-red-500 font-bold text-sm">{error}</p>}
                      <button 
                        disabled={loading}
                        className="w-full bg-primary text-white py-6 rounded-2xl font-black uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-primary/30 disabled:opacity-50"
                      >
                        {loading ? "Traitement..." : "Confirmer la Réservation"}
                      </button>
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
