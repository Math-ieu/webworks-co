import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/cdn-cgi/"],
      },
      {
        userAgent: ["Googlebot", "Bingbot", "Slurp", "DuckDuckBot", "Baiduspider", "YandexBot"],
        allow: "/",
        disallow: ["/api/", "/cdn-cgi/"],
      },
    ],
    sitemap: "https://www.webworks-co.dev/sitemap.xml",
    host: "https://www.webworks-co.dev",
  };
}
