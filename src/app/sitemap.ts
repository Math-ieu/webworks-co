import { MetadataRoute } from "next";
import { getTeamMembers } from "@/data/team";
import { guides } from "@/data/guides";
import { MOBILE_APPS_PRIVACY } from "@/data/mobile-apps-privacy";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.webworks-co.dev";
  const lastModified = new Date();

  const routes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/services`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/developpement-web`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/developpement-mobile`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/logiciel-sur-mesure`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/cybersecurite`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/a-propos`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/equipe`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/guides`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/reservation`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/mentions-legales`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/politique-de-confidentialite`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  const guideRoutes: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: `${baseUrl}/guides/${guide.slug}`,
    lastModified: new Date(guide.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const teamRoutes: MetadataRoute.Sitemap = getTeamMembers().map((member) => ({
    url: `${baseUrl}/equipe/${member.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const appPrivacyRoutes: MetadataRoute.Sitemap = MOBILE_APPS_PRIVACY.filter(
    (app) => app.privacyPath !== "/politique-de-confidentialite"
  ).map((app) => ({
    url: `${baseUrl}${app.privacyPath}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...routes, ...appPrivacyRoutes, ...guideRoutes, ...teamRoutes];
}
