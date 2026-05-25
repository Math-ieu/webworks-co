"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/config";

const copy = {
  fr: {
    formType: "Demande depuis Accueil",
    successTitle: "Message Envoyé !",
    successText: "Merci pour votre confiance. Nous vous recontacterons très prochainement.",
    sendAnother: "Envoyer un autre message",
    name: "Votre Nom",
    email: "Votre Email",
    subject: "Objet de votre demande",
    message: "Votre Projet...",
    send: "Envoyer",
    sending: "Envoi...",
    errorFallback: "Erreur lors de l'envoi",
  },
  en: {
    formType: "Request from Home",
    successTitle: "Message Sent!",
    successText: "Thanks for your trust. We will get back to you shortly.",
    sendAnother: "Send another message",
    name: "Your Name",
    email: "Your Email",
    subject: "Subject",
    message: "Your Project...",
    send: "Send",
    sending: "Sending...",
    errorFallback: "Error while sending",
  },
} as const;

interface HomeBookingFormProps {
  locale: Locale;
}

export default function HomeBookingForm({ locale }: HomeBookingFormProps) {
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

  if (sent) {
    return (
      <div className="bg-white p-8 md:p-10 rounded-[2rem] md:rounded-[3rem] shadow-2xl text-center py-12 animate-in fade-in zoom-in duration-500">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">
          <i className="fa fa-check"></i>
        </div>
        <h3 className="text-xl md:text-2xl font-black mb-4 uppercase">{t.successTitle}</h3>
        <p className="text-foreground/60 font-bold mb-8 text-sm md:text-base">{t.successText}</p>
        <button 
          onClick={() => setSent(false)} 
          className="text-primary font-black uppercase tracking-widest text-xs underline"
        >
          {t.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 md:p-10 rounded-[2rem] md:rounded-[3rem] shadow-2xl space-y-4 md:space-y-6">
      <input 
        name="name"
        required
        type="text" 
        placeholder={t.name}
        className="w-full bg-gray-50 border-none rounded-xl md:rounded-2xl py-4 md:py-5 px-6 md:px-8 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm md:text-base" 
      />
      <input 
        name="email"
        required
        type="email" 
        placeholder={t.email}
        className="w-full bg-gray-50 border-none rounded-xl md:rounded-2xl py-4 md:py-5 px-6 md:px-8 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm md:text-base" 
      />
      <input 
        name="subject"
        required
        type="text" 
        placeholder={t.subject}
        className="w-full bg-gray-50 border-none rounded-xl md:rounded-2xl py-4 md:py-5 px-6 md:px-8 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm md:text-base" 
      />
      <textarea 
        name="message"
        required
        rows={4} 
        placeholder={t.message}
        className="w-full bg-gray-50 border-none rounded-xl md:rounded-2xl py-4 md:py-5 px-6 md:px-8 outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold resize-none text-sm md:text-base"
      ></textarea>
      
      {error && <p className="text-red-500 font-bold text-xs">{error}</p>}
      
      <button 
        disabled={loading}
        className="w-full bg-primary text-white py-4 md:py-5 rounded-xl md:rounded-2xl font-black uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-primary/30 text-xs md:text-sm disabled:opacity-50"
      >
        {loading ? t.sending : t.send}
      </button>
    </form>
  );
}
