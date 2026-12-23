import type { MetadataRoute } from "next";
import { LOCALES, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(LOCALES.map((l) => [l.id, SITE_URL + l.path]));
  return LOCALES.map((l) => ({ url: SITE_URL + l.path, alternates: { languages } }));
}
