"use client";

import { useState } from "react";
import Link from "next/link";

interface WizardOption {
  id: string;
  label: string;
  desc?: string;
  icon: string;
}

type ServiceKey = "web" | "mobile" | "ia" | "cyber" | "conseil";

const SERVICE_OPTIONS: (WizardOption & { id: ServiceKey })[] = [
  {
    id: "web",
    label: "Site web / E-commerce",
    desc: "Vitrine, boutique CMI, refonte ou SaaS",
    icon: "globe",
  },
  {
    id: "mobile",
    label: "Application mobile",
    desc: "iOS & Android, MVP ou app métier",
    icon: "mobile-screen-button",
  },
  {
    id: "ia",
    label: "Logiciel métier / IA",
    desc: "CRM, ERP, automatisation ou assistant IA",
    icon: "brain",
  },
  {
    id: "cyber",
    label: "Audit & Cybersécurité",
    desc: "Pentest, failles, conformité Loi 09-08",
    icon: "shield-halved",
  },
  {
    id: "conseil",
    label: "Je ne sais pas encore",
    desc: "Aidez-moi à définir la meilleure solution",
    icon: "comments",
  },
];

const GOAL_OPTIONS_BY_SERVICE: Record<ServiceKey, WizardOption[]> = {
  web: [
    { id: "vitrine", label: "Présenter mon activité", desc: "Site vitrine professionnel", icon: "building" },
    { id: "ecommerce", label: "Vendre en ligne", desc: "E-commerce avec paiement CMI / Stripe", icon: "cart-shopping" },
    { id: "refonte", label: "Refondre mon site actuel", desc: "Plus moderne, rapide et visible sur Google", icon: "arrows-rotate" },
    { id: "saas", label: "Créer une plateforme / SaaS", desc: "Espace client, réservations ou outil web", icon: "layer-group" },
  ],
  mobile: [
    { id: "mvp", label: "Tester une idée (MVP)", desc: "Première version rapide iOS & Android", icon: "rocket" },
    { id: "full-app", label: "Application client complète", desc: "Publiée sur App Store & Google Play", icon: "store" },
    { id: "internal-app", label: "Application pour mon équipe", desc: "Suivi terrain, logistique ou gestion", icon: "users" },
    { id: "app-update", label: "Améliorer une app existante", desc: "Refonte UX, bugs ou nouvelles fonctions", icon: "wrench" },
  ],
  ia: [
    { id: "excel", label: "Remplacer Excel / tâches manuelles", desc: "Centraliser et simplifier mon suivi", icon: "table" },
    { id: "assistant", label: "Automatiser avec l'IA", desc: "Devis, emails, support ou documents", icon: "robot" },
    { id: "crm", label: "Créer un CRM / ERP sur mesure", desc: "Adapté exactement à votre métier", icon: "diagram-project" },
    { id: "bi", label: "Tableaux de bord & données", desc: "Piloter vos chiffres en temps réel", icon: "chart-line" },
  ],
  cyber: [
    { id: "flash", label: "Audit rapide de mon site / API", desc: "Identifier les failles critiques", icon: "magnifying-glass" },
    { id: "pentest", label: "Test d'intrusion complet", desc: "Simulation d'attaque (Pentest)", icon: "user-shield" },
    { id: "cndp", label: "Conformité Loi 09-08 / DGSSI", desc: "Protection des données & bonnes pratiques", icon: "scale-balanced" },
    { id: "urgent-sec", label: "Problème de sécurité actuel", desc: "Intervention et sécurisation rapide", icon: "triangle-exclamation" },
  ],
  conseil: [
    { id: "clients", label: "Avoir plus de clients en ligne", icon: "bullhorn" },
    { id: "digital", label: "Digitaliser mon entreprise", icon: "laptop-code" },
    { id: "secure", label: "Sécuriser mes outils existants", icon: "lock" },
    { id: "discuss", label: "Échanger avec un ingénieur", icon: "phone-volume" },
  ],
};

const STAGE_OPTIONS: WizardOption[] = [
  { id: "idea", label: "J'ai juste une idée", desc: "À clarifier ensemble", icon: "lightbulb" },
  { id: "existing", label: "J'ai déjà un existant", desc: "Site, app ou outil à améliorer", icon: "rotate" },
  { id: "specs", label: "Mon besoin est déjà défini", desc: "Prêt à être chiffré", icon: "file-lines" },
  { id: "urgent", label: "Besoin urgent", desc: "Je souhaite démarrer vite", icon: "bolt" },
];

const TIMELINE_OPTIONS: WizardOption[] = [
  { id: "asap", label: "Dès que possible", desc: "Sous 1 mois", icon: "bolt" },
  { id: "1-3m", label: "Dans 1 à 3 mois", icon: "calendar" },
  { id: "3m+", label: "Dans 3 mois ou plus", icon: "calendar-days" },
  { id: "estimate", label: "Juste une estimation d'abord", icon: "calculator" },
];

const BUDGET_OPTIONS: WizardOption[] = [
  { id: "<8k", label: "Moins de 8 000 MAD", icon: "coins" },
  { id: "8-20k", label: "8 000 à 20 000 MAD", icon: "wallet" },
  { id: "20-50k", label: "20 000 à 50 000 MAD", icon: "briefcase" },
  { id: "50k+", label: "Plus de 50 000 MAD", icon: "building-columns" },
  { id: "unknown", label: "À définir ensemble", icon: "handshake" },
];

const TOTAL_STEPS = 6; // 5 question steps + 1 contact step

interface ProjectWizardFormProps {
  source: string;
  headerLabel?: string;
}

export default function ProjectWizardForm({
  source,
  headerLabel = "Estimation rapide • 30 secondes",
}: ProjectWizardFormProps) {
  const [step, setStep] = useState(0);
  const [service, setService] = useState<(WizardOption & { id: ServiceKey }) | null>(null);
  const [goal, setGoal] = useState<WizardOption | null>(null);
  const [stage, setStage] = useState<WizardOption | null>(null);
  const [timeline, setTimeline] = useState<WizardOption | null>(null);
  const [budget, setBudget] = useState<WizardOption | null>(null);
  const [contact, setContact] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const resetWizard = () => {
    setStep(0);
    setService(null);
    setGoal(null);
    setStage(null);
    setTimeline(null);
    setBudget(null);
    setContact("");
    setError("");
    setSent(false);
  };

  const progressPercent = Math.round(((step + 1) / TOTAL_STEPS) * 100);

  const isValidContact = (value: string) => {
    const trimmed = value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const digitsOnly = trimmed.replace(/\D/g, "");
    return emailRegex.test(trimmed) || digitsOnly.length >= 8;
  };

  const buildAnswers = () => [
    { question: "Service recherché", answer: service?.label || "" },
    { question: "Objectif principal", answer: goal?.label || "" },
    { question: "Avancement du projet", answer: stage?.label || "" },
    { question: "Délai souhaité", answer: timeline?.label || "" },
    { question: "Budget envisagé", answer: budget?.label || "" },
  ];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const trimmed = contact.trim();
    if (!isValidContact(trimmed)) {
      setError("Veuillez saisir un numéro de téléphone/WhatsApp ou une adresse email valide.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source,
          contact: trimmed,
          answers: buildAnswers(),
        }),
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
      <div className="bg-white/95 backdrop-blur-xl p-8 md:p-10 rounded-3xl shadow-2xl text-center py-12 animate-in fade-in zoom-in duration-500 border border-slate-200/80">
        <div className="w-16 h-16 bg-emerald-500/10 text-emerald-600 rounded-2xl border border-emerald-500/20 flex items-center justify-center mx-auto mb-6 text-2xl shadow-sm">
          <i className="fa fa-check" aria-hidden="true"></i>
        </div>
        <div className="font-mono text-xs uppercase tracking-widest text-emerald-600 font-bold mb-2">
          Demande bien reçue
        </div>
        <h3 className="text-xl md:text-2xl font-black mb-3 uppercase tracking-tight text-slate-900">
          On s&apos;occupe de vous !
        </h3>
        <p className="text-slate-600 font-medium mb-8 text-sm md:text-base max-w-sm mx-auto leading-relaxed">
          Merci ! Notre équipe a bien reçu vos réponses et vous recontactera à{" "}
          <strong className="text-slate-900 break-all">{contact}</strong> sous 24h ouvrées.
        </p>
        <button
          type="button"
          onClick={resetWizard}
          className="text-primary font-black uppercase tracking-widest text-xs hover:text-primary-dark underline inline-flex items-center space-x-1 cursor-pointer"
        >
          <span>Faire une autre demande</span>
          <i className="fa fa-arrow-right text-[10px]" aria-hidden="true"></i>
        </button>
      </div>
    );
  }

  const renderOptionGrid = <T extends WizardOption>(
    options: T[],
    selectedId: string | undefined,
    onSelect: (option: T) => void
  ) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {options.map((opt) => {
        const isSelected = selectedId === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onSelect(opt)}
            className={`group text-left p-4 rounded-2xl border transition-all duration-200 flex items-start gap-3.5 cursor-pointer ${
              isSelected
                ? "bg-primary/5 border-primary shadow-md shadow-primary/10"
                : "bg-slate-50 border-slate-200 hover:bg-white hover:border-primary/50 hover:shadow-sm"
            }`}
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                isSelected
                  ? "bg-primary text-white"
                  : "bg-white border border-slate-200 text-primary group-hover:bg-primary group-hover:text-white group-hover:border-primary"
              }`}
            >
              <i className={`fa fa-${opt.icon} text-sm`} aria-hidden="true"></i>
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-slate-900 leading-snug">{opt.label}</div>
              {opt.desc && (
                <div className="text-xs text-slate-500 mt-0.5 leading-snug">{opt.desc}</div>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );

  const stepConfig = [
    {
      title: "De quel service avez-vous besoin ?",
      subtitle: "Cliquez simplement sur une option pour continuer.",
    },
    {
      title: "Quel est votre objectif principal ?",
      subtitle: "Sélectionnez ce qui se rapproche le plus de votre projet.",
    },
    {
      title: "Où en est votre projet aujourd'hui ?",
      subtitle: "Aucune rédaction requise, un clic suffit.",
    },
    {
      title: "Quel délai envisagez-vous ?",
      subtitle: "Cela nous aide à organiser le premier échange.",
    },
    {
      title: "Avez-vous une idée de budget ?",
      subtitle: "Approximatif — vous pouvez aussi choisir « À définir ensemble ».",
    },
    {
      title: "Où peut-on vous recontacter ?",
      subtitle: "Laissez simplement votre numéro, WhatsApp ou email — on vous appelle.",
    },
  ];

  const currentStepInfo = stepConfig[step];

  return (
    <div className="relative rounded-3xl bg-white/95 backdrop-blur-xl p-6 md:p-8 shadow-2xl border border-slate-200/80">
      {/* Header + Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="font-mono text-[11px] text-primary font-bold uppercase tracking-wider">
            {headerLabel}
          </span>
          <span className="font-mono text-[11px] text-slate-400 font-semibold shrink-0">
            Étape {step + 1}/{TOTAL_STEPS}
          </span>
        </div>
        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Question Heading */}
      <div className="mb-5">
        <h3 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight leading-snug">
          {currentStepInfo.title}
        </h3>
        <p className="text-xs md:text-sm text-slate-500 mt-1">{currentStepInfo.subtitle}</p>
      </div>

      {/* Step Content */}
      <div className="min-h-[220px]">
        {step === 0 &&
          renderOptionGrid(SERVICE_OPTIONS, service?.id, (opt) => {
            if (service?.id !== opt.id) setGoal(null);
            setService(opt);
            setStep(1);
          })}

        {step === 1 &&
          renderOptionGrid(
            GOAL_OPTIONS_BY_SERVICE[service?.id || "conseil"],
            goal?.id,
            (opt) => {
              setGoal(opt);
              setStep(2);
            }
          )}

        {step === 2 &&
          renderOptionGrid(STAGE_OPTIONS, stage?.id, (opt) => {
            setStage(opt);
            setStep(3);
          })}

        {step === 3 &&
          renderOptionGrid(TIMELINE_OPTIONS, timeline?.id, (opt) => {
            setTimeline(opt);
            setStep(4);
          })}

        {step === 4 &&
          renderOptionGrid(BUDGET_OPTIONS, budget?.id, (opt) => {
            setBudget(opt);
            setStep(5);
          })}

        {step === 5 && (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Compact recap chips */}
            <div className="flex flex-wrap gap-2 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
              {buildAnswers().map((item) => (
                <span
                  key={item.question}
                  className="inline-flex items-center px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-semibold text-slate-700"
                >
                  <i className="fa fa-check text-emerald-500 mr-1.5 text-[9px]" aria-hidden="true"></i>
                  {item.answer}
                </span>
              ))}
            </div>

            {/* Single contact field */}
            <div>
              <label
                htmlFor={`wizard-contact-${source}`}
                className="block text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-2 font-semibold"
              >
                Téléphone, WhatsApp ou Email *
              </label>
              <input
                id={`wizard-contact-${source}`}
                name="contact"
                type="text"
                required
                autoFocus
                value={contact}
                onChange={(e) => {
                  setContact(e.target.value);
                  if (error) setError("");
                }}
                placeholder="Ex : +212 6 12 34 56 78 ou nom@entreprise.ma"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 px-4 outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-medium text-sm text-slate-900 placeholder:text-slate-400"
              />
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-600 text-xs font-semibold">
                {error}
              </div>
            )}

            <button
              disabled={loading}
              type="submit"
              className="w-full bg-primary hover:bg-primary-dark text-white py-4 rounded-xl font-black uppercase tracking-widest transition-all shadow-xl shadow-primary/25 hover:shadow-primary/40 active:scale-98 text-xs disabled:opacity-50 flex items-center justify-center space-x-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <i className="fa fa-spinner fa-spin text-xs" aria-hidden="true"></i>
                  <span>Envoi en cours...</span>
                </>
              ) : (
                <>
                  <span>Être recontacté gratuitement</span>
                  <i className="fa fa-arrow-right text-xs" aria-hidden="true"></i>
                </>
              )}
            </button>

            <p className="text-[11px] text-slate-500 leading-relaxed">
              Vos informations servent uniquement à vous recontacter (Loi 09-08 / CNDP).{" "}
              <Link href="/mentions-legales" className="text-primary hover:underline font-semibold">
                Politique de confidentialité
              </Link>
              .
            </p>
          </form>
        )}
      </div>

      {/* Navigation Footer */}
      {step > 0 && (
        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              setError("");
              setStep((prev) => Math.max(0, prev - 1));
            }}
            className="text-xs font-bold text-slate-500 hover:text-primary transition-colors inline-flex items-center space-x-1.5 cursor-pointer"
          >
            <i className="fa fa-arrow-left text-[10px]" aria-hidden="true"></i>
            <span>Question précédente</span>
          </button>

          <button
            type="button"
            onClick={resetWizard}
            className="text-[11px] font-medium text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
          >
            Recommencer
          </button>
        </div>
      )}
    </div>
  );
}
