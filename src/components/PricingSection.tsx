"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { type PlanPricing, type Currency } from "@/data/pricing";

interface PricingSectionProps {
  tag: string;
  title: string;
  highlight: string;
  description?: string;
  plans: PlanPricing[];
}

const currencies: { code: Currency; label: string; symbol: string }[] = [
  { code: "MAD", label: "MAD (DH)", symbol: "DH" },
  { code: "EUR", label: "EUR (€)", symbol: "€" },
  { code: "USD", label: "USD ($)", symbol: "$" },
];

export default function PricingSection({
  tag,
  title,
  highlight,
  description = "Nos forfaits sont adaptés pour les entreprises au Maroc et à l'international. Choisissez votre devise préférée.",
  plans,
}: PricingSectionProps) {
  const [currency, setCurrency] = useState<Currency>("MAD");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("webworks_currency") as Currency | null;
      if (saved && (saved === "MAD" || saved === "EUR" || saved === "USD")) {
        queueMicrotask(() => {
          setCurrency(saved);
        });
      }
    } catch {
      // ignore storage access issues
    }
  }, []);

  const handleCurrencyChange = (newCurrency: Currency) => {
    setCurrency(newCurrency);
    try {
      localStorage.setItem("webworks_currency", newCurrency);
    } catch {
      // ignore
    }
  };

  const renderPrice = (plan: PlanPricing) => {
    if (plan.isCustomPrice) {
      return (
        <span className="text-3xl md:text-4xl font-black text-slate-900 font-mono tracking-tight">
          {plan.customPriceText || "Sur Devis"}
        </span>
      );
    }

    const value = plan.prices[currency];

    if (currency === "USD") {
      return (
        <>
          <span className="text-xl font-black text-primary mr-1 font-mono">$</span>
          <span className="text-3xl md:text-4xl font-black text-slate-900 font-mono tracking-tight">
            {value}
          </span>
        </>
      );
    }

    if (currency === "EUR") {
      return (
        <>
          <span className="text-3xl md:text-4xl font-black text-slate-900 font-mono tracking-tight">
            {value}
          </span>
          <span className="text-xl font-black text-primary ml-1.5 font-mono">€</span>
        </>
      );
    }

    // Default MAD
    return (
      <>
        <span className="text-3xl md:text-4xl font-black text-slate-900 font-mono tracking-tight">
          {value}
        </span>
        <span className="text-sm md:text-base font-black text-primary ml-1.5 font-mono">
          MAD
        </span>
      </>
    );
  };

  return (
    <section className="py-20 md:py-28 bg-slate-50/80 digital-grid border-t border-slate-200/60">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-xs font-semibold mb-4">
            <span>{tag}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tighter uppercase text-slate-900">
            {title} <br />
            <span className="gradient-text">{highlight}</span>
          </h2>
          <p className="mt-4 text-slate-600 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>

          {/* Currency Switcher */}
          <div className="mt-8 inline-flex items-center p-1.5 rounded-2xl bg-white border border-slate-200 shadow-sm gap-1">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest px-3 hidden sm:inline">
              Devise :
            </span>
            {currencies.map((c) => {
              const isActive = currency === c.code;
              return (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => handleCurrencyChange(c.code)}
                  className={`px-4 py-1.5 rounded-xl text-xs font-mono font-bold tracking-wider transition-all cursor-pointer ${
                    isActive
                      ? "bg-primary text-white shadow-md shadow-primary/25"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                  aria-pressed={isActive}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`bg-white p-8 md:p-10 rounded-3xl shadow-md transition-all duration-300 flex flex-col justify-between relative hover:-translate-y-1 ${
                plan.popular
                  ? "border-2 border-primary shadow-xl shadow-primary/15"
                  : "border border-slate-200/80"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-white px-3.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider shadow-sm">
                  RECOMMANDÉ
                </div>
              )}

              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="font-mono text-[10px] text-slate-400 font-bold">
                    FORMULE_0{i + 1}
                  </span>
                </div>

                <h3 className="text-xl font-black uppercase mb-2 tracking-tight text-slate-900">
                  {plan.title}
                </h3>
                <p className="text-xs text-slate-500 mb-6 font-medium leading-relaxed">
                  {plan.desc}
                </p>

                <div className="flex items-baseline mb-6 pb-6 border-b border-slate-100 min-h-[52px]">
                  {renderPrice(plan)}
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li
                      key={j}
                      className="flex items-center space-x-3 text-xs font-semibold text-slate-700"
                    >
                      <div className="w-4 h-4 bg-emerald-500/10 text-emerald-600 rounded-full flex items-center justify-center text-[8px] shrink-0">
                        <i className="fa fa-check" aria-hidden="true"></i>
                      </div>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/reservation"
                className={`w-full py-3.5 rounded-xl font-black uppercase tracking-widest text-xs text-center inline-block transition-all ${
                  plan.popular
                    ? "bg-primary hover:bg-primary-dark text-white shadow-lg shadow-primary/25"
                    : "bg-slate-900 hover:bg-primary text-white"
                }`}
              >
                Réserver ce projet
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
