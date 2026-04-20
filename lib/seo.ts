import type { Metadata } from "next";

export const SITE_NAME = "Binelek Labs";
export const SITE_DESCRIPTION =
  "Risk infrastructure for trading desks. One book, one model, one calm dashboard.";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://binelek.com";

export function buildMetadata(opts: {
  title?: string;
  description?: string;
  path?: string;
} = {}): Metadata {
  const title = opts.title ? `${opts.title} — ${SITE_NAME}` : `${SITE_NAME} — ${SITE_DESCRIPTION}`;
  const description = opts.description ?? SITE_DESCRIPTION;
  const url = opts.path ? `${siteUrl}${opts.path}` : siteUrl;
  return {
    title,
    description,
    metadataBase: new URL(siteUrl),
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
