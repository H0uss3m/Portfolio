import { LANGS, type Lang } from "@/content/ui";

export function isLang(value: string): value is Lang {
  return (LANGS as string[]).includes(value);
}

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
