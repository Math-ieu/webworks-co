import AppPrivacyPolicyView from "@/components/AppPrivacyPolicyView";
import { buildMetadata } from "@/lib/seo";
import { getMobileAppPrivacyBySlug } from "@/data/mobile-apps-privacy";

const solvaApp = getMobileAppPrivacyBySlug("solva2048")!;

export const metadata = buildMetadata({
  title: `Politique de Confidentialité — ${solvaApp.name} | Webworks & Consulting`,
  description: `Politique de confidentialité officielle de l'application mobile ${solvaApp.name} (${solvaApp.packageId}) éditée par Webworks & Consulting : données locales, Google AdMob, RGPD et Loi 09-08.`,
  path: "/politique-de-confidentialite",
  ogAlt: `Politique de confidentialité ${solvaApp.name}`,
});

export default function PolitiqueDeConfidentialiteSolvaPage() {
  return (
    <AppPrivacyPolicyView
      app={solvaApp}
      canonicalPath="/politique-de-confidentialite"
    />
  );
}
