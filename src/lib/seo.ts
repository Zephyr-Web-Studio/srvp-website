import type { Metadata } from "next";

export const DEFAULT_SITE_NAME = "Shri Renuka Vidya Peetha School & PU College";

export function getSiteUrl(): string {
  const configured = process.env.SITE_URL?.trim();
  if (configured && /^https?:\/\//i.test(configured)) {
    return configured.replace(/\/+$/, "");
  }
  return "https://example.edu.in";
}

export function isProductionIndexingEnabled(): boolean {
  return process.env.NEXT_PUBLIC_SITE_ENV === "production";
}

interface BuildPageMetadataInput {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: BuildPageMetadataInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${getSiteUrl()}${normalizedPath}`;
  const allowIndex = isProductionIndexingEnabled() && !noIndex;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | ${DEFAULT_SITE_NAME}`,
      description,
      url,
      siteName: DEFAULT_SITE_NAME,
      type: "website",
      locale: "en_IN",
    },
    robots: allowIndex
      ? { index: true, follow: true }
      : { index: false, follow: false },
  };
}
