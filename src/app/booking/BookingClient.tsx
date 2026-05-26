"use client";

import { useState } from "react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";

const copy = {
  fr: {
    title: "Réservez",
    titleAccent: "Votre Place.",
    home: "Accueil",
    booking: "Réservation",
    heading: "Planifiez",
    headingAccent: "Maintenant.",
    body:
      "Remplissez le formulaire ci-dessous pour réserver une consultation ou une intervention technique. Notre équipe vous répondra en moins de 24h.",
    directCall: "Appel Direct",
    successTitle: "Demande Reçue !",
    successText: "Nous reviendrons vers vous très bientôt.",
    successAction: "Nouvelle réservation",
    name: "Nom",
    email: "Email",
    subject: "Objet de votre demande",
    serviceType: "Type de Service",
    web: "Développement Web",
    mobile: "Développement Mobile",
    desktop: "IA & Logiciels Métiers",
    logiciel: "Audit & Cybersécurité",
    message: "Détails de votre demande...",
    confirm: "Confirmer la Réservation",
    processing: "Traitement...",
    errorFallback: "Erreur lors de l'envoi",
  },
  en: {
    title: "Book",
    titleAccent: "Your Slot.",
    home: "Home",
    booking: "Booking",
    heading: "Plan",
    headingAccent: "Now.",
    body:
      "Fill out the form below to book a consultation or technical intervention. Our team will reply within 24 hours.",
    directCall: "Direct Call",
    successTitle: "Request Received!",
    successText: "We will get back to you very soon.",
    successAction: "New booking",
    name: "Name",
    email: "Email",
    subject: "Subject",
    serviceType: "Service Type",
    web: "Web Development",
    mobile: "Mobile Development",
    desktop: "AI & Custom Software",
    logiciel: "Audit & Cybersecurity",
    message: "Your request details...",
    confirm: "Confirm Booking",
    processing: "Processing...",
    errorFallback: "Error while sending",
  },
} as const;

interface BookingClientProps {
  locale: Locale;
}

export default function BookingClient({ locale }: BookingClientProps) {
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
      type: formData.get("service"),
      message: formData.get("message"),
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
            <span className="text-primary">{t.booking}</span>
          </nav>
        </div>
      </section>

      {/* 2. Booking Section */}
      <section className="pb-16 md:pb-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-black rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-24 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full -mr-48 -mt-48 blur-[100px]" />
            <div className="flex flex-col lg:flex-row items-center gap-12 md:gap-20 relative z-10">
              <div className="lg:w-1/2">
                <h2 className="text-white text-4xl md:text-7xl font-black leading-tight md:leading-none tracking-tighter mb-6 md:mb-8 uppercase">{t.heading} <br /> <span className="text-primary">{t.headingAccent}</span></h2>
                <p className="text-white/60 text-lg md:text-xl leading-relaxed mb-8 md:mb-10">{t.body}</p>
                <div className="flex items-center space-x-4 md:space-x-6">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-primary/20 rounded-xl md:rounded-2xl flex items-center justify-center text-primary text-xl md:text-2xl">
                    <i className="fa fa-phone-alt"></i>
                  </div>
                  <div className="text-white">
                    <div className="text-[10px] md:text-xs font-black uppercase tracking-widest text-white/40 mb-1">{t.directCall}</div>
                    <div className="text-xl md:text-2xl font-black">+212 6 69 37 26 03</div>
                  </div>
                </div>
              </div>
              <div className="lg:w-1/2 w-full">
                <div className="bg-white p-8 md:p-14 rounded-[2rem] md:rounded-[3.5rem] shadow-2xl">
                  {sent ? (
                    <div className="text-center py-10 md:py-10 animate-in fade-in zoom-in duration-500">
                      <div className="w-16 h-16 md:w-20 md:h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 md:mb-8 text-2xl md:text-3xl">
                        <i className="fa fa-check"></i>
                      </div>
                      <h3 className="text-xl md:text-2xl font-black mb-4 uppercase">{t.successTitle}</h3>
                      <p className="text-foreground/60 font-bold mb-8 text-sm md:text-base">{t.successText}</p>
                      <button onClick={() => setSent(false)} className="text-primary font-black uppercase tracking-widest text-[10px] md:text-xs underline">{t.successAction}</button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        <input name="name" required type="text" placeholder={t.name} className="w-full bg-gray-50 border-none rounded-xl md:rounded-2xl py-4 md:py-5 px-6 md:px-8 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm md:text-base" />
                        <input name="email" required type="email" placeholder={t.email} className="w-full bg-gray-50 border-none rounded-xl md:rounded-2xl py-4 md:py-5 px-6 md:px-8 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm md:text-base" />
                      </div>
                      <input name="subject" required type="text" placeholder={t.subject} className="w-full bg-gray-50 border-none rounded-xl md:rounded-2xl py-4 md:py-5 px-6 md:px-8 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm md:text-base" />
                      <select name="service" required className="w-full bg-gray-50 border-none rounded-xl md:rounded-2xl py-4 md:py-5 px-6 md:px-8 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold appearance-none text-sm md:text-base">
                        <option value="">{t.serviceType}</option>
                        <option value="Web">{t.web}</option>
                        <option value="Mobile">{t.mobile}</option>
                        <option value="Desktop">{t.desktop}</option>
                        <option value="Logiciel">{t.logiciel}</option>
                      </select>
                      <textarea name="message" required rows={4} placeholder={t.message} className="w-full bg-gray-50 border-none rounded-xl md:rounded-2xl py-4 md:py-5 px-6 md:px-8 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold resize-none text-sm md:text-base"></textarea>
                      {error && <p className="text-red-500 font-bold text-xs md:text-sm">{error}</p>}
                      <button 
                        disabled={loading}
                        className="w-full bg-primary text-white py-4 md:py-6 rounded-xl md:rounded-2xl font-black uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-primary/30 disabled:opacity-50 text-xs md:text-sm"
                      >
                        {loading ? t.processing : t.confirm}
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
