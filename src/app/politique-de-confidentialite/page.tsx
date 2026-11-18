import Link from "next/link";
import JsonLd, { getBreadcrumbSchema } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { COMPANY } from "@/data/company";
import { MOBILE_APPS_PRIVACY } from "@/data/mobile-apps-privacy";

export const metadata = buildMetadata({
  title: "Politique de Confidentialité — Applications Mobiles & Web | Webworks & Consulting",
  description:
    "Politique de confidentialité des applications mobiles éditées par Webworks & Consulting (ColorFlow Sort Master, Somnia, Solva 2048) : Google AdMob, identifiant publicitaire, RGPD et Loi 09-08.",
  path: "/politique-de-confidentialite",
});

export default function PolitiqueDeConfidentialitePage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Accueil", url: COMPANY.domain },
    { name: "Politique de Confidentialité", url: `${COMPANY.domain}/politique-de-confidentialite` },
  ]);

  return (
    <div className="pt-28 md:pt-32">
      <JsonLd data={breadcrumbSchema} />

      <section className="bg-[#070b14] text-white py-14 md:py-20 mb-12 border-b border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 digital-grid-dark opacity-60 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10 max-w-4xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary font-mono text-xs font-semibold mb-4">
            <span>APPS MOBILES • ADMOB • RGPD &amp; LOI 09-08</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 text-white">
            Politique de <span className="gradient-text">Confidentialité.</span>
          </h1>
          <p className="text-white/70 text-sm md:text-base max-w-2xl mx-auto mb-5">
            Dernière mise à jour : novembre 2026 — Applicable à nos applications mobiles publiées sur Google Play et à notre site{" "}
            <strong className="text-white">www.webworks-co.dev</strong>.
          </p>
          <nav className="flex justify-center items-center space-x-3 text-xs font-mono uppercase tracking-widest text-white/50">
            <Link href="/" className="hover:text-primary transition-colors">
              Accueil
            </Link>
            <span>/</span>
            <span className="text-primary font-bold">Politique de Confidentialité</span>
          </nav>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900">
              1. Responsable du traitement &amp; Applications couvertes
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              La présente politique de confidentialité décrit la manière dont <strong>{COMPANY.name}</strong> (basée à {COMPANY.address.city}, {COMPANY.address.country}) traite les informations dans le cadre de ses applications mobiles et de son site web.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {MOBILE_APPS_PRIVACY.map((app) => (
                <Link
                  key={app.packageId}
                  href={`/politique-de-confidentialite/${app.slug}`}
                  className="group p-4 rounded-xl bg-slate-50 hover:bg-white border border-slate-200/60 hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="text-sm font-bold text-slate-900 group-hover:text-primary transition-colors">
                      {app.name}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">{app.type}</div>
                    <div className="text-[11px] font-mono text-primary mt-2 break-all">{app.packageId}</div>
                  </div>
                  <div className="text-[11px] font-bold text-primary mt-3 inline-flex items-center">
                    <span>Voir la politique dédiée</span>
                    <i className="fa fa-arrow-right ml-1.5 text-[9px] group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900">
              2. Données collectées &amp; Stockage local
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Nos applications mobiles ne requièrent <strong>aucune création de compte utilisateur</strong> et ne collectent directement aucune donnée nominative (nom, adresse postale, numéro de téléphone ou mot de passe).
            </p>
            <ul className="space-y-2.5 text-sm md:text-base text-slate-600 list-disc pl-5">
              <li>
                <strong>Données de jeu et préférences locales :</strong> votre progression, scores, paramètres de langue, favoris sonores et préférences sont enregistrés <strong>localement sur votre appareil</strong> et ne sont pas envoyés vers nos serveurs.
              </li>
              <li>
                <strong>Prise de contact volontaire :</strong> si vous nous écrivez par courriel à{" "}
                <a href={`mailto:${COMPANY.email}`} className="text-primary font-semibold hover:underline">
                  {COMPANY.email}
                </a>{" "}
                pour le support technique, votre adresse email et le contenu de votre message sont utilisés uniquement pour traiter votre demande.
              </li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900">
              3. Publicités &amp; Services tiers (Google AdMob)
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Pour proposer nos applications gratuitement, nous utilisons le service publicitaire <strong>Google AdMob</strong> fourni par Google LLC (bannières, annonces à l&apos;ouverture et vidéos récompensées optionnelles).
            </p>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Lorsque des annonces sont chargées ou affichées, le SDK Google Mobile Ads peut collecter et traiter automatiquement certaines données techniques :
            </p>
            <ul className="space-y-2.5 text-sm md:text-base text-slate-600 list-disc pl-5">
              <li>
                <strong>Identifiant publicitaire de l&apos;appareil</strong> (Android Advertising ID / <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">AD_ID</code> ou équivalent iOS), utilisé pour la personnalisation (si consentie), le plafonnement de fréquence et la mesure de performance.
              </li>
              <li>
                <strong>Données techniques et d&apos;appareil :</strong> adresse IP (permettant une localisation géographique approximative par pays/ville), modèle du terminal, version du système d&apos;exploitation, langue et données de diagnostic.
              </li>
              <li>
                <strong>Interactions publicitaires :</strong> affichages, clics et validation des récompenses vidéo pour débloquer des fonctionnalités bonus en jeu ou dans l&apos;application.
              </li>
            </ul>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed pt-1">
              Pour en savoir plus sur la gestion des données par Google, consultez les{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-semibold hover:underline"
              >
                Règles de confidentialité de Google
              </a>{" "}
              et la page{" "}
              <a
                href="https://policies.google.com/technologies/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-semibold hover:underline"
              >
                Comment Google utilise les données publicitaires
              </a>
              .
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900">
              4. Consentement (RGPD / UMP) &amp; Choix de l&apos;utilisateur
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi marocaine n° 09-08 (CNDP) :
            </p>
            <ul className="space-y-2.5 text-sm md:text-base text-slate-600 list-disc pl-5">
              <li>
                <strong>Gestion du consentement (EEE / Royaume-Uni) :</strong> lors du premier lancement, une fenêtre de consentement Google UMP (User Messaging Platform) vous permet d&apos;accepter, de refuser ou de gérer vos préférences concernant les annonces personnalisées.
              </li>
              <li>
                <strong>Réglages de votre appareil :</strong> vous pouvez à tout moment réinitialiser votre identifiant publicitaire ou désactiver la personnalisation des annonces dans les paramètres Android (<em>Paramètres &gt; Google &gt; Annonces</em>).
              </li>
              <li>
                <strong>Suppression des données locales :</strong> la désinstallation de l&apos;application ou la suppression de ses données depuis les paramètres système efface l&apos;intégralité des préférences et progressions stockées sur l&apos;appareil.
              </li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900">
              5. Autorisations techniques des applications
            </h2>
            <ul className="space-y-2.5 text-sm md:text-base text-slate-600 list-disc pl-5">
              <li>
                <strong>Accès Internet et état du réseau :</strong> indispensable pour le chargement des annonces AdMob.
              </li>
              <li>
                <strong>Service de lecture média au premier plan &amp; notifications (Somnia uniquement) :</strong> utilisé exclusivement pour maintenir la lecture des ambiances sonores en arrière-plan ou lorsque l&apos;écran est éteint, et afficher les contrôles de lecture.
              </li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900">
              6. Protection des mineurs
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Nos applications s&apos;adressent à un public général et ne ciblent pas spécifiquement les enfants de moins de 13 ans (ou l&apos;âge minimal applicable dans votre pays). Nous ne collectons pas sciemment de données personnelles auprès de mineurs. Si vous pensez qu&apos;un enfant nous a transmis des données personnelles par courriel, contactez-nous pour que nous puissions les supprimer sans délai.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900">
              7. Modifications &amp; Contact
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Nous pouvons mettre à jour la présente politique afin de refléter les évolutions légales ou techniques (notamment celles des SDK Google). Toute question relative à vos données personnelles ou à l&apos;exercice de vos droits peut être adressée à{" "}
              <a href={`mailto:${COMPANY.email}`} className="text-primary font-semibold hover:underline">
                {COMPANY.email}
              </a>
              . Consultez également nos{" "}
              <Link href="/mentions-legales" className="text-primary font-semibold hover:underline">
                Mentions Légales
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
