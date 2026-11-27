import type { MetadataRoute } from "next";
import { services } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");
  const paths = ["", "/about", "/services", "/projects", "/projects/btt-arj-rvnl-project", "/gallery", "/contact", "/request-quote", "/privacy-policy", "/terms-and-conditions", ...services.map((service) => `/services/${service.slug}`)];
  return paths.map((path) => ({ url: `${base}${path}` }));
}
