"use client";

import Link from "next/link";
import ProjectWizardForm from "@/components/ProjectWizardForm";

export default function BookingClient() {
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
                  Répondez étape par étape en quelques clics — rien à rédiger. Laissez simplement vos coordonnées à la fin et nous vous recontactons sous 24h ouvrées.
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
                <ProjectWizardForm
                  source="Page Réservation"
                  headerLabel="Demande de devis • En quelques clics"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
