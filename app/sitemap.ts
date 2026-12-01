import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return [base, `${base}/cv`, ...projects.map((p) => `${base}/projects/${p.slug}`)].map((url) => ({ url }));
}
