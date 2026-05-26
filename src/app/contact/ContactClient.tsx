"use client";

import { useState } from "react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";

const copy = {
  fr: {
    formType: "Contact Général",
    title: "Contactez",
    titleAccent: "Nous.",
    home: "Accueil",
    contact: "Contact",
    detailsTitle: "Nos Coordonnées",
    office: "Bureau",
    phone: "Téléphone",
    email: "Email",
    location: "Maarif, Casablanca, Maroc",
    successTitle: "Message Envoyé !",
    successText: "Merci de nous avoir contactés. Nous vous répondrons dans les plus brefs délais.",
    sendAnother: "Envoyer un autre message",
    name: "Votre Nom",
    emailPlaceholder: "Votre Email",
    subject: "Sujet",
    message: "Votre Message...",
    send: "Envoyer le Message",
    sending: "Envoi en cours...",
    errorFallback: "Erreur lors de l'envoi",
  },
  en: {
    formType: "General Contact",
    title: "Contact",
    titleAccent: "Us.",
    home: "Home",
    contact: "Contact",
    detailsTitle: "Our Details",
    office: "Office",
    phone: "Phone",
    email: "Email",
    location: "Maarif, Casablanca, Morocco",
    successTitle: "Message Sent!",
    successText: "Thanks for reaching out. We will reply shortly.",
    sendAnother: "Send another message",
    name: "Your Name",
    emailPlaceholder: "Your Email",
    subject: "Subject",
    message: "Your Message...",
    send: "Send Message",
    sending: "Sending...",
    errorFallback: "Error while sending",
  },
} as const;

interface ContactClientProps {
  locale: Locale;
}

export default function ContactClient({ locale }: ContactClientProps) {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const t = copy[locale];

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
      type: t.formType,
      locale,
    };

    try {
      const res = await fetch("/api/send", {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || t.errorFallback);
      }
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="pt-40">
      {/* 1. Page Header */}
      <section className="bg-gray-50 py-16 md:py-24 mb-12 md:mb-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-4 md:mb-6">{t.title} <br /> <span className="gradient-text">{t.titleAccent}</span></h1>
          <nav className="flex justify-center space-x-4 text-[10px] md:text-sm font-bold uppercase tracking-widest text-foreground/40">
            <Link href={`/${locale}`} className="hover:text-primary transition-colors">{t.home}</Link>
            <span>/</span>
            <span className="text-primary">{t.contact}</span>
          </nav>
        </div>
      </section>

      {/* 2. Contact Grid */}
      <section className="pb-16 md:pb-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-12 md:gap-20">
            <div className="lg:w-1/3 space-y-12">
              <div>
                <h6 className="text-primary font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mb-6 text-xs md:text-sm">{t.detailsTitle}</h6>
                <div className="space-y-6 md:space-y-8">
                  {[
                    { icon: "map-marker-alt", label: t.office, value: t.location },
                    { icon: "phone-alt", label: t.phone, value: "+212 6 69 37 26 03" },
                    { icon: "envelope", label: t.email, value: "contact@webworks-co.dev" }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start space-x-4 md:space-x-6">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-xl md:rounded-2xl flex items-center justify-center flex-shrink-0">
                        <i className={`fa fa-${item.icon} text-primary text-sm md:text-base`}></i>
                      </div>
                      <div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-foreground/40 mb-1">{item.label}</div>
                        <div className="text-base md:text-lg font-black">{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="lg:w-2/3">
              <div className="bg-white rounded-[2.5rem] md:rounded-[3.5rem] shadow-2xl p-8 md:p-16 border border-gray-100">
                {sent ? (
                  <div className="text-center py-10 md:py-20 animate-in fade-in zoom-in duration-500">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 md:mb-8 text-2xl md:text-3xl">
                      <i className="fa fa-check"></i>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-black mb-4 uppercase">{t.successTitle}</h3>
                    <p className="text-foreground/60 font-bold mb-8 md:mb-10 text-sm md:text-base">{t.successText}</p>
                    <button onClick={() => setSent(false)} className="text-primary font-black uppercase tracking-widest text-[10px] md:text-xs underline">{t.sendAnother}</button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                      <input name="name" required type="text" placeholder={t.name} className="w-full bg-gray-50 border-none rounded-xl md:rounded-2xl py-4 md:py-5 px-6 md:px-8 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm md:text-base" />
                      <input name="email" required type="email" placeholder={t.emailPlaceholder} className="w-full bg-gray-50 border-none rounded-xl md:rounded-2xl py-4 md:py-5 px-6 md:px-8 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm md:text-base" />
                    </div>
                    <input name="subject" type="text" placeholder={t.subject} className="w-full bg-gray-50 border-none rounded-xl md:rounded-2xl py-4 md:py-5 px-6 md:px-8 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm md:text-base" />
                    <textarea name="message" required rows={6} placeholder={t.message} className="w-full bg-gray-50 border-none rounded-xl md:rounded-2xl py-4 md:py-5 px-6 md:px-8 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold resize-none text-sm md:text-base"></textarea>
                    {error && <p className="text-red-500 font-bold text-xs md:text-sm">{error}</p>}
                    <button 
                      disabled={loading}
                      className="bg-primary text-white px-10 md:px-12 py-4 md:py-5 rounded-full font-black uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-primary/20 w-full md:w-auto disabled:opacity-50 disabled:cursor-not-allowed text-xs md:text-sm"
                    >
                      {loading ? t.sending : t.send}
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
