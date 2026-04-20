import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/products";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://binelek.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = [
    "/",
    "/products",
    "/manifesto",
    "/roadmap",
    "/status",
    "/legal/privacy",
    "/legal/terms",
    "/legal/disclaimer",
  ];
  const productPaths = PRODUCTS.map((p) => p.href);
  return [...staticPaths, ...productPaths].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: now,
  }));
}
