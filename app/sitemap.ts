import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/config";
import { getAllProducts } from "@/lib/products";

const SITE_LAST_MODIFIED = new Date("2026-12-08");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/solutions",
    "/pdf",
    "/image-editor",
    "/impressum",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency:
      route === "/impressum" || route === "/privacy" || route === "/terms"
        ? ("monthly" as const)
        : ("weekly" as const),
    priority: route === "" ? 1 : route === "/solutions" ? 0.9 : 0.8,
  }));

  const productRoutes = getAllProducts().map((product) => ({
    url: `${SITE_URL}/solutions/${product.slug}`,
    lastModified: new Date(product.releaseDate),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes];
}
