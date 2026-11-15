import Link from "next/link";
import JsonLd, { getBreadcrumbSchema } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { guides } from "@/data/guides";

export const metadata = buildMetadata({
  title: "Guides Pratiques Digital, CMI & Cybersécurité au Maroc | Webworks & Co",
  description:
    "Conseils concrets pour les entreprises au Maroc : tarifs de création de site web, intégration paiement CMI, conformité Loi 09-08 CNDP et budget d'application mobile.",
  path: "/guides",
  ogAlt: "Guides pratiques Webworks & Consulting Maroc",
});

export default function GuidesPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Accueil", url: "https://www.webworks-co.dev" },
    { name: "Guides Pratiques", url: "https://www.webworks-co.dev/guides" },
  ]);

  return (
    <div className="pt-28 md:pt-32">
      <JsonLd data={breadcrumbSchema} />

      <section className="bg-[#070b14] text-white py-16 md:py-24 mb-12 md:mb-16 relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 digital-grid-dark opacity-60 pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-primary/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 text-center relative z-10 max-w-4xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary font-mono text-xs font-semibold mb-4">
            <span>RESSOURCES &amp; CONSEILS MAROC</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter mb-4 text-white">
            Guides Pratiques <span className="gradient-text">Digital &amp; Sécurité.</span>
          </h1>

          <p className="text-white/70 text-sm md:text-base max-w-2xl mx-auto mb-6 leading-relaxed">
            Des repères transparents sur les budgets, les délais, le paiement CMI et la conformité Loi 09-08 pour réussir votre projet numérique au Maroc.
          </p>

          <nav className="flex justify-center items-center space-x-3 text-xs font-mono uppercase tracking-widest text-white/50">
            <Link href="/" className="hover:text-primary transition-colors">
              Accueil
            </Link>
            <span>/</span>
            <span className="text-primary font-bold">Guides</span>
          </nav>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {guides.map((guide) => (
              <article
                key={guide.slug}
                className="group bg-white p-8 rounded-3xl border border-slate-200/80 shadow-md hover:shadow-xl hover:border-primary/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4 text-xs font-mono">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-bold">
                      {guide.category}
                    </span>
                    <span className="text-slate-400">{guide.readingTime}</span>
                  </div>

                  <h2 className="text-xl md:text-2xl font-black tracking-tight text-slate-900 group-hover:text-primary transition-colors mb-3 leading-snug">
                    <Link href={`/guides/${guide.slug}`}>{guide.title}</Link>
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {guide.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={`/guides/${guide.slug}`}
                    className="text-primary font-bold text-xs uppercase tracking-wider inline-flex items-center group-hover:text-primary-dark"
                  >
                    <span>Lire le guide complet</span>
                    <i className="fa fa-arrow-right ml-2 text-[10px] group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-[#070b14] text-white border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight mb-4">
            Un projet en tête au Maroc ou à l&apos;international ?
          </h2>
          <p className="text-white/70 text-sm md:text-base mb-8">
            Échangez 30 minutes gratuitement avec nos ingénieurs pour obtenir un cadrage technique et un devis chiffré sous 24h.
          </p>
          <Link
            href="/reservation"
            className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-black uppercase tracking-widest transition-all shadow-xl shadow-primary/30 text-xs inline-flex items-center space-x-2"
          >
            <span>Demander un cadrage gratuit</span>
            <i className="fa fa-arrow-right text-xs" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
