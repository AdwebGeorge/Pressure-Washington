import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

// City pages are added here once they are built and published.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    ...services.map((s) => `/${s.slug}`),
    "/soft-washing",
    "/commercial",
    "/pricing",
    "/get-your-price",
    "/guarantee",
    "/service-areas",
    "/about",
    "/contact",
    "/terms",
    "/privacy",
    "/sms-terms",
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 }));
}
