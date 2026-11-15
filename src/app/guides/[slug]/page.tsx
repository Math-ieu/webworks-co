import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import JsonLd, { getArticleSchema, getBreadcrumbSchema } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { guides, getGuideBySlug } from "@/data/guides";
import { COMPANY } from "@/data/company";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  return buildMetadata({
    title: guide.seoTitle,
    description: guide.description,
    path: `/guides/${guide.slug}`,
    ogTitle: guide.title,
    ogDescription: guide.description,
    ogAlt: guide.title,
    type: "article",
    publishedTime: guide.publishedAt,
    modifiedTime: guide.updatedAt,
  });
}

export default async function GuideDetailPage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const url = `${COMPANY.domain}/guides/${guide.slug}`;

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Accueil", url: COMPANY.domain },
    { name: "Guides", url: `${COMPANY.domain}/guides` },
    { name: guide.title, url },
  ]);

  const articleSchema = getArticleSchema({
    headline: guide.title,
    description: guide.description,
    url,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
  });

  const otherGuides = guides.filter((g) => g.slug !== guide.slug);

  return (
    <div className="pt-28 md:pt-32">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={articleSchema} />

      <section className="bg-[#070b14] text-white py-14 md:py-20 mb-12 relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 digital-grid-dark opacity-60 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-4xl">
          <nav className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/50 mb-6">
            <Link href="/" className="hover:text-primary transition-colors">
              Accueil
            </Link>
            <span>/</span>
            <Link href="/guides" className="hover:text-primary transition-colors">
              Guides
            </Link>
            <span>/</span>
            <span className="text-primary font-bold">{guide.category}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-white/60 mb-4">
            <span className="px-3 py-1 rounded-full bg-primary/20 text-primary font-bold">
              {guide.category}
            </span>
            <span>{guide.readingTime}</span>
            <span>•</span>
            <span>Mis à jour le {guide.updatedAt}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
            {guide.title}
          </h1>
        </div>
      </section>

      <article className="pb-16 md:pb-24">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <p className="text-base md:text-lg text-slate-700 leading-relaxed font-medium mb-10 p-6 rounded-2xl bg-slate-50 border border-slate-200/80">
            {guide.intro}
          </p>

          <div className="space-y-10">
            {guide.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, i) => (
                  <p key={i} className="text-slate-600 text-base leading-relaxed">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-3 pt-2">
                    {section.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start space-x-3 text-slate-700 text-sm md:text-base leading-relaxed bg-white p-4 rounded-xl border border-slate-200/70"
                      >
                        <i className="fa fa-check-circle text-primary mt-1 shrink-0" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-12 p-6 md:p-8 rounded-3xl bg-primary/5 border border-primary/20">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-primary mb-2">
              À retenir
            </div>
            <p className="text-slate-800 font-semibold text-base leading-relaxed mb-6">
              {guide.keyTakeaway}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href={guide.relatedServiceHref}
                className="bg-primary hover:bg-primary-dark text-white px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-center transition-all"
              >
                {guide.relatedServiceLabel}
              </Link>
              <Link
                href="/reservation"
                className="bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-center transition-all"
              >
                Demander un devis gratuit
              </Link>
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-slate-200">
            <h3 className="text-xl font-black uppercase tracking-tight text-slate-900 mb-6">
              Autres guides utiles
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherGuides.map((item) => (
                <Link
                  key={item.slug}
                  href={`/guides/${item.slug}`}
                  className="p-5 rounded-2xl bg-slate-50 hover:bg-white border border-slate-200/80 hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-mono text-primary font-bold block mb-2">
                      {item.category}
                    </span>
                    <span className="font-bold text-sm text-slate-900 leading-snug block mb-3">
                      {item.title}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-primary inline-flex items-center">
                    Lire <i className="fa fa-arrow-right ml-1.5 text-[10px]" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
