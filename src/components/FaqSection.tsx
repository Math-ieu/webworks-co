"use client";

import { useState } from "react";
import { defaultFaqs, type FaqItem } from "@/data/faqs";

export type { FaqItem };
export { defaultFaqs };

interface FaqSectionProps {
  faqs?: FaqItem[];
  badge?: string;
  title?: string;
  highlight?: string;
  description?: string;
}

export default function FaqSection({ 
  faqs = defaultFaqs,
  badge = "// FOIRE_AUX_QUESTIONS",
  title = "Questions Fréquentes",
  highlight = "Maroc & International.",
  description = "Retrouvez les réponses clés sur notre méthode de travail, nos technologies et notre accompagnement à Casablanca et partout dans le monde."
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-20 md:py-28 bg-slate-50/70 border-t border-b border-slate-200/60 relative">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs font-semibold mb-4">
            <span>{badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 uppercase">
            {title} <br />
            <span className="gradient-text">{highlight}</span>
          </h2>
          <p className="mt-4 text-slate-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl border border-slate-200/80 transition-all overflow-hidden shadow-xs hover:border-primary/40"
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  className="w-full p-5 md:p-6 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  aria-expanded={isOpen}
                >
                  <span className="font-bold text-slate-900 text-sm md:text-base leading-snug">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen ? "bg-primary text-white rotate-180" : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    <i className="fa fa-chevron-down text-xs" aria-hidden="true"></i>
                  </div>
                </button>
                {isOpen && (
                  <div className="px-5 pb-6 md:px-6 md:pb-6 text-slate-600 text-xs md:text-sm leading-relaxed border-t border-slate-100 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
