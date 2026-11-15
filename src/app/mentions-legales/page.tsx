import Link from "next/link";
import JsonLd, { getBreadcrumbSchema } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { COMPANY } from "@/data/company";

export const metadata = buildMetadata({
  title: "Mentions Légales & Confidentialité (Loi 09-08 / CNDP) | Webworks & Consulting",
  description:
    "Mentions légales, politique de protection des données personnelles conforme à la Loi 09-08 (CNDP Maroc) et engagements de propriété intellectuelle de Webworks & Consulting.",
  path: "/mentions-legales",
});

export default function MentionsLegalesPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Accueil", url: COMPANY.domain },
    { name: "Mentions Légales & Confidentialité", url: `${COMPANY.domain}/mentions-legales` },
  ]);

  const legalIdentifiers = [
    { label: "Dénomination", value: `${COMPANY.name} (${COMPANY.legal.legalForm})` },
    { label: "Localisation", value: `${COMPANY.address.district}, ${COMPANY.address.city}, ${COMPANY.address.country}` },
    { label: "Téléphone", value: COMPANY.phoneDisplay },
    { label: "Courriel", value: COMPANY.email },
    ...(COMPANY.legal.ice ? [{ label: "ICE", value: COMPANY.legal.ice }] : []),
    ...(COMPANY.legal.rc ? [{ label: "Registre de Commerce (RC)", value: COMPANY.legal.rc }] : []),
    ...(COMPANY.legal.ifNumber ? [{ label: "Identifiant Fiscal (IF)", value: COMPANY.legal.ifNumber }] : []),
  ];

  return (
    <div className="pt-28 md:pt-32">
      <JsonLd data={breadcrumbSchema} />

      <section className="bg-[#070b14] text-white py-14 md:py-20 mb-12 border-b border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 digital-grid-dark opacity-60 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10 max-w-4xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary font-mono text-xs font-semibold mb-4">
            <span>TRANSPARENCE &amp; CONFORMITÉ</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 text-white">
            Mentions Légales &amp; <span className="gradient-text">Confidentialité.</span>
          </h1>
          <nav className="flex justify-center items-center space-x-3 text-xs font-mono uppercase tracking-widest text-white/50">
            <Link href="/" className="hover:text-primary transition-colors">
              Accueil
            </Link>
            <span>/</span>
            <span className="text-primary font-bold">Mentions Légales</span>
          </nav>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl space-y-10">
          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm">
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 mb-4">
              1. Éditeur du site
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-6">
              Le site <strong>www.webworks-co.dev</strong> est édité par <strong>{COMPANY.name}</strong>, représentée par ses ingénieurs fondateurs basés à Casablanca, Maroc.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {legalIdentifiers.map((item) => (
                <div key={item.label} className="p-4 rounded-xl bg-slate-50 border border-slate-200/60">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                    {item.label}
                  </div>
                  <div className="text-sm font-bold text-slate-900 mt-1">{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900">
              2. Protection des données personnelles (Loi 09-08 / CNDP)
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Conformément à la loi marocaine n° 09-08 relative à la protection des personnes physiques à l&apos;égard du traitement des données à caractère personnel, les informations recueillies via nos formulaires de contact et de demande de devis (nom, adresse électronique, objet et description du projet) sont utilisées exclusivement pour étudier votre besoin, vous répondre et établir un devis commercial.
            </p>
            <ul className="space-y-2.5 text-sm md:text-base text-slate-600 list-disc pl-5">
              <li>
                <strong>Absence de revente :</strong> vos données ne sont jamais vendues, louées ni cédées à des tiers commerciaux.
              </li>
              <li>
                <strong>Durée de conservation :</strong> les demandes de contact sans suite sont conservées au maximum 24 mois à compter du dernier échange.
              </li>
              <li>
                <strong>Vos droits :</strong> vous disposez d&apos;un droit d&apos;accès, de rectification et d&apos;opposition en écrivant à{" "}
                <a href={`mailto:${COMPANY.email}`} className="text-primary font-semibold hover:underline">
                  {COMPANY.email}
                </a>
                .
              </li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900">
              3. Engagements contractuels &amp; Propriété intellectuelle
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Sauf mention contraire expresse dans un contrat spécifique, l&apos;ensemble du code source, des maquettes et des livrables développés sur mesure pour un client lui est cédé en pleine propriété dès règlement complet de la prestation. Le client conserve également la propriété directe de son nom de domaine et de ses comptes d&apos;hébergement.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900">
              4. Hébergement &amp; Mesure d&apos;audience
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              Ce site est hébergé sur infrastructure cloud sécurisée (Vercel Inc.) avec chiffrement HTTPS/TLS activé sur l&apos;ensemble des pages. La mesure d&apos;audience est réalisée via Vercel Analytics sans dépôt de cookies publicitaires tiers.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
