import type { Metadata } from "next";

export const SITE_URL = "https://www.webworks-co.dev";
export const SITE_NAME = "Webworks & Consulting";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/img/og-image.png`;

interface BuildMetadataOptions {
  title: string;
  description: string;
  path?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogAlt?: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
}

export function buildMetadata({
  title,
  description,
  path = "/",
  ogTitle,
  ogDescription,
  ogAlt = `${SITE_NAME} - Agence Web, Logiciels & Cybersécurité à Casablanca`,
  image = DEFAULT_OG_IMAGE,
  imageWidth = 1200,
  imageHeight = 630,
  type = "website",
  publishedTime,
  modifiedTime,
}: BuildMetadataOptions): Metadata {
  const normalizedPath = path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: ogTitle || title,
      description: ogDescription || description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      images: [
        {
          url: image,
          secureUrl: image,
          width: imageWidth,
          height: imageHeight,
          alt: ogAlt,
        },
      ],
      locale: "fr_MA",
      type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle || title,
      description: ogDescription || description,
      images: [image],
    },
  };
}
