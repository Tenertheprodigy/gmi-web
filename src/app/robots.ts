import type { MetadataRoute } from "next";
import { launchApproved, siteUrl } from "@/config/company";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      ...(launchApproved
        ? { allow: "/", disallow: ["/api/"] }
        : { disallow: "/" }),
    },
    ...(launchApproved ? { sitemap: `${siteUrl}/sitemap.xml` } : {}),
  };
}
