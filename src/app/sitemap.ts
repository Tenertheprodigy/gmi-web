import type { MetadataRoute } from "next";
import { launchApproved, siteUrl } from "@/config/company";
import { products } from "@/config/products";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!launchApproved) return [];
  return [
    "",
    "/about",
    "/services",
    "/products",
    "/global-trade",
    "/contact",
    "/privacy",
    "/terms",
    "/compliance",
    "/corporate-information",
    ...products.filter((p) => p.confirmed).map((p) => `/products/${p.slug}`),
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
