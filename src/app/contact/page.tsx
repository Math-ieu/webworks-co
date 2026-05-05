"use client";

import { useState } from "react";
import Link from "next/link";

export default function Contact() {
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
      message: formData.get("message"),
      type: "Contact Général",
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
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">Contactez <br /> <span className="gradient-text">Nous.</span></h1>
          <nav className="flex justify-center space-x-4 text-sm font-bold uppercase tracking-widest text-foreground/40">
            <Link href="/" className="hover:text-primary transition-colors">Accueil</Link>
            <span>/</span>
            <span className="text-primary">Contact</span>
          </nav>
        </div>
      </section>

      {/* 2. Contact Grid */}
      <section className="pb-32">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20">
            <div className="lg:w-1/3 space-y-12">
              <div>
                <h6 className="text-primary font-black uppercase tracking-[0.3em] mb-6">Nos Coordonnées</h6>
                <div className="space-y-8">
                  {[
                    { icon: "map-marker-alt", label: "Bureau", value: "Maarif, Casablanca, Maroc" },
                    { icon: "phone-alt", label: "Téléphone", value: "06 69 37 26 03" },
                    { icon: "envelope", label: "Email", value: "contact@webworks-co.dev" }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start space-x-6">
                      <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                        <i className={`fa fa-${item.icon} text-primary`}></i>
                      </div>
                      <div>
                        <div className="text-xs font-black uppercase tracking-widest text-foreground/40 mb-1">{item.label}</div>
                        <div className="text-lg font-black">{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="lg:w-2/3">
              <div className="bg-white rounded-[3.5rem] shadow-2xl p-10 md:p-16 border border-gray-100">
                {sent ? (
                  <div className="text-center py-20 animate-in fade-in zoom-in duration-500">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 text-3xl">
                      <i className="fa fa-check"></i>
                    </div>
                    <h3 className="text-3xl font-black mb-4 uppercase">Message Envoyé !</h3>
                    <p className="text-foreground/60 font-bold mb-10">Merci de nous avoir contactés. Nous vous répondrons dans les plus brefs délais.</p>
                    <button onClick={() => setSent(false)} className="text-primary font-black uppercase tracking-widest text-xs underline">Envoyer un autre message</button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <input name="name" required type="text" placeholder="Votre Nom" className="w-full bg-gray-50 border-none rounded-2xl py-5 px-8 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold" />
                      <input name="email" required type="email" placeholder="Votre Email" className="w-full bg-gray-50 border-none rounded-2xl py-5 px-8 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold" />
                    </div>
                    <input name="subject" type="text" placeholder="Sujet" className="w-full bg-gray-50 border-none rounded-2xl py-5 px-8 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold" />
                    <textarea name="message" required rows={6} placeholder="Votre Message..." className="w-full bg-gray-50 border-none rounded-2xl py-5 px-8 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold resize-none"></textarea>
                    {error && <p className="text-red-500 font-bold text-sm">{error}</p>}
                    <button 
                      disabled={loading}
                      className="bg-primary text-white px-12 py-5 rounded-full font-black uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-primary/20 w-full md:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? "Envoi en cours..." : "Envoyer le Message"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Map Section */}
      <section className="h-[500px] w-full grayscale contrast-125">
        <iframe 
          className="w-full h-full"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.8463515438864!2d-7.640823724303761!3d33.58334467333644!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7d2948719f9d9%3A0x6b4f4972e2788e04!2sMaarif%2C%20Casablanca%2020250%2C%20Morocco!5e0!3m2!1sen!2sfr!4v1714896000000!5m2!1sen!2sfr" 
          loading="lazy"
        ></iframe>
      </section>
    </div>
  );
}
