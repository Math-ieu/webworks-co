import { notFound } from "next/navigation";
import type { Metadata } from "next";
import AppPrivacyPolicyView from "@/components/AppPrivacyPolicyView";
import { buildMetadata } from "@/lib/seo";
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
    path: app.privacyPath,
    ogAlt: `Politique de confidentialité ${app.name}`,
  });
}

export default async function AppPrivacyPolicyPage({ params }: Props) {
  const { slug } = await params;
  const app = getMobileAppPrivacyBySlug(slug);

  if (!app) {
    notFound();
  }

  return <AppPrivacyPolicyView app={app} canonicalPath={app.privacyPath} />;
}
