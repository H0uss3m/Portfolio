import type { MetadataRoute } from "next";
import { slugs } from "@/content/case-meta";
import { LANGS } from "@/content/ui";
import { siteUrl } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  return LANGS.flatMap((lang) => [
    { url: `${siteUrl}/${lang}`, lastModified: new Date() },
    ...slugs.map((slug) => ({ url: `${siteUrl}/${lang}/projects/${slug}`, lastModified: new Date() })),
  ]);
}
