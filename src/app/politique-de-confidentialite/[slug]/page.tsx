import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import JsonLd, { getBreadcrumbSchema } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { COMPANY } from "@/data/company";
import {
  MOBILE_APPS_PRIVACY,
  getMobileAppPrivacyBySlug,
} from "@/data/mobile-apps-privacy";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return MOBILE_APPS_PRIVACY.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const app = getMobileAppPrivacyBySlug(slug);
  if (!app) return {};

  return buildMetadata({
    title: `Politique de Confidentialité — ${app.name} | Webworks & Consulting`,
    description: `Politique de confidentialité officielle de l'application mobile ${app.name} (${app.packageId}) éditée par Webworks & Consulting : données locales, Google AdMob, RGPD et Loi 09-08.`,
    path: `/politique-de-confidentialite/${app.slug}`,
    ogAlt: `Politique de confidentialité ${app.name}`,
  });
}

export default async function AppPrivacyPolicyPage({ params }: Props) {
  const { slug } = await params;
  const app = getMobileAppPrivacyBySlug(slug);

  if (!app) {
    notFound();
  }

  const pageUrl = `${COMPANY.domain}/politique-de-confidentialite/${app.slug}`;
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Accueil", url: COMPANY.domain },
    {
      name: "Politique de Confidentialité",
      url: `${COMPANY.domain}/politique-de-confidentialite`,
    },
    { name: app.name, url: pageUrl },
  ]);

  const otherApps = MOBILE_APPS_PRIVACY.filter((item) => item.slug !== app.slug);

  return (
    <div className="pt-28 md:pt-32">
      <JsonLd data={breadcrumbSchema} />

      <section className="bg-[#070b14] text-white py-14 md:py-20 mb-12 border-b border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 digital-grid-dark opacity-60 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10 max-w-4xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary font-mono text-xs font-semibold mb-4">
            <span>{app.packageId} • RGPD &amp; LOI 09-08</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4 text-white">
            Politique de Confidentialité —{" "}
            <span className="gradient-text">{app.name}.</span>
          </h1>

          <p className="text-white/70 text-sm md:text-base max-w-2xl mx-auto mb-5 leading-relaxed">
            Dernière mise à jour : {app.lastUpdated} — Applicable à l&apos;application mobile{" "}
            <strong className="text-white">{app.name}</strong> ({app.type}) éditée par{" "}
            <strong className="text-white">{COMPANY.name}</strong>.
          </p>

          <nav className="flex flex-wrap justify-center items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/50">
            <Link href="/" className="hover:text-primary transition-colors">
              Accueil
            </Link>
            <span>/</span>
            <Link
              href="/politique-de-confidentialite"
              className="hover:text-primary transition-colors"
            >
              Confidentialité Apps
            </Link>
            <span>/</span>
            <span className="text-primary font-bold">{app.name}</span>
          </nav>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900">
              1. Éditeur &amp; Application concernée
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              La présente politique de confidentialité s&apos;applique spécifiquement à l&apos;application mobile{" "}
              <strong>{app.name}</strong> (identifiant de paquet :{" "}
              <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono text-primary">
                {app.packageId}
              </code>
              ), éditée par <strong>{COMPANY.name}</strong>, basée à {COMPANY.address.city},{" "}
              {COMPANY.address.country}. {app.shortDesc}
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900">
              2. Données collectées &amp; Stockage local
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              <strong>{app.name}</strong> ne nécessite <strong>aucune création de compte</strong> et ne collecte directement aucune information personnellement identifiable (nom, adresse postale, numéro de téléphone ou mot de passe).
            </p>
            <ul className="space-y-2.5 text-sm md:text-base text-slate-600 list-disc pl-5">
              <li>
                <strong>Stockage sur votre appareil :</strong> {app.localDataDescription}
              </li>
              <li>
                <strong>Support utilisateur par courriel :</strong> si vous contactez notre équipe à{" "}
                <a
                  href={`mailto:${COMPANY.email}?subject=Support%20${encodeURIComponent(app.name)}`}
                  className="text-primary font-semibold hover:underline"
                >
                  {COMPANY.email}
                </a>
                , votre adresse email et votre message sont utilisés uniquement pour vous répondre et résoudre votre demande.
              </li>
            </ul>
            <p className="text-xs md:text-sm text-slate-500 bg-slate-50 p-4 rounded-xl border border-slate-200/60">
              {app.nonCollectedNote}
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900">
              3. Publicités &amp; Services tiers (Google AdMob)
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Afin de maintenir <strong>{app.name}</strong> accessible gratuitement, l&apos;application intègre le SDK publicitaire <strong>Google AdMob</strong> (Google LLC) pour diffuser des {app.adFormatsDescription} (par exemple pour {app.adRewardUseCase}).
            </p>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Dans ce cadre, Google Mobile Ads peut collecter et traiter automatiquement :
            </p>
            <ul className="space-y-2.5 text-sm md:text-base text-slate-600 list-disc pl-5">
              <li>
                <strong>L&apos;identifiant publicitaire de l&apos;appareil</strong> (Android Advertising ID /{" "}
                <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">AD_ID</code> ou équivalent iOS), utilisé pour la diffusion, la limitation de fréquence et la mesure de performance (et la personnalisation uniquement si vous y consentez).
              </li>
              <li>
                <strong>Des informations techniques :</strong> adresse IP (localisation approximative pays/ville), modèle d&apos;appareil, version du système, langue et journaux de diagnostic/performance.
              </li>
              <li>
                <strong>Les interactions publicitaires :</strong> affichages, clics et validation des récompenses vidéo.
              </li>
            </ul>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed pt-1">
              Pour en savoir plus sur les pratiques de Google, consultez les{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-semibold hover:underline"
              >
                Règles de confidentialité de Google
              </a>{" "}
              et la documentation{" "}
              <a
                href="https://policies.google.com/technologies/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-semibold hover:underline"
              >
                Utilisation des données publicitaires par Google
              </a>
              .
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900">
              4. Consentement (RGPD / UMP) &amp; Vos droits (Loi 09-08)
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi marocaine n° 09-08 (CNDP) :
            </p>
            <ul className="space-y-2.5 text-sm md:text-base text-slate-600 list-disc pl-5">
              <li>
                <strong>Gestion du consentement (EEE / Royaume-Uni) :</strong> au premier lancement de {app.name}, une boîte de dialogue Google UMP (User Messaging Platform) vous permet d&apos;accepter, de refuser ou de paramétrer les annonces personnalisées.
              </li>
              <li>
                <strong>Paramètres système :</strong> vous pouvez réinitialiser l&apos;identifiant publicitaire ou désactiver la personnalisation des publicités à tout moment dans les réglages de votre appareil (<em>Paramètres &gt; Google &gt; Annonces</em> sur Android).
              </li>
              <li>
                <strong>Suppression des données :</strong> la désinstallation de {app.name} ou l&apos;effacement du cache/stockage depuis les paramètres système supprime immédiatement toutes les données locales associées.
              </li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900">
              5. Autorisations techniques de {app.name}
            </h2>
            <ul className="space-y-2.5 text-sm md:text-base text-slate-600 list-disc pl-5">
              {app.permissions.map((perm) => (
                <li key={perm.title}>
                  <strong>{perm.title} :</strong> {perm.description}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900">
              6. Protection des mineurs
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              {app.name} s&apos;adresse à un public général et ne vise pas spécifiquement les enfants de moins de 13 ans (ou l&apos;âge minimum requis selon la législation locale). Nous ne collectons pas sciemment de données personnelles auprès de mineurs. Si vous estimez qu&apos;un enfant nous a envoyé des données par courriel, contactez-nous afin que nous procédions à leur suppression immédiate.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900">
              7. Mises à jour &amp; Contact
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Nous pouvons actualiser cette politique de confidentialité pour refléter des évolutions réglementaires ou techniques. Pour toute question concernant <strong>{app.name}</strong> ou pour exercer vos droits, contactez-nous à{" "}
              <a
                href={`mailto:${COMPANY.email}?subject=Confidentialit%C3%A9%20${encodeURIComponent(app.name)}`}
                className="text-primary font-semibold hover:underline"
              >
                {COMPANY.email}
              </a>
              .
            </p>
            <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-4 text-xs font-bold">
              <Link href="/politique-de-confidentialite" className="text-primary hover:underline">
                ← Toutes nos applications mobiles
              </Link>
              <Link href="/mentions-legales" className="text-slate-600 hover:text-primary hover:underline">
                Mentions légales du site
              </Link>
            </div>
          </div>

          <div className="pt-4">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-500 mb-4">
              Politiques des autres applications Webworks &amp; Consulting
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {otherApps.map((other) => (
                <Link
                  key={other.slug}
                  href={`/politique-de-confidentialite/${other.slug}`}
                  className="p-5 rounded-2xl bg-slate-50 hover:bg-white border border-slate-200/80 hover:border-primary/40 hover:shadow-md transition-all flex items-center justify-between"
                >
                  <div>
                    <div className="font-bold text-slate-900 text-sm">{other.name}</div>
                    <div className="text-xs text-slate-500">{other.type}</div>
                    <div className="text-[11px] font-mono text-primary mt-1">{other.packageId}</div>
                  </div>
                  <i className="fa fa-arrow-right text-xs text-primary" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
