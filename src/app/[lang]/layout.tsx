import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { isLang, siteUrl } from "@/lib/i18n";
import { LANGS, ui } from "@/content/ui";

export const viewport: Viewport = { themeColor: "#f5f1e8" };

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = ui[lang];
  const title = `Houssem BEN MUSTAPHA · ${lang === "fr" ? "Développeur front-end React / Next.js" : "React / Next.js front-end developer"}`;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: "%s · Houssem BEN MUSTAPHA" },
    description: t.heroLead,
    alternates: { languages: { fr: "/fr", en: "/en" } },
    openGraph: { title, description: t.heroLead, type: "website", locale: lang === "fr" ? "fr_FR" : "en_GB" },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang}>
      <body>{children}</body>
    </html>
  );
}
