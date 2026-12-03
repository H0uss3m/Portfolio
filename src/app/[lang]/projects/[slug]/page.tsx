import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { CaseStudyView } from "@/components/CaseStudyView";
import { caseStudies } from "@/content/case-studies";
import { isSlug, slugs } from "@/content/case-meta";
import { LANGS } from "@/content/ui";
import { isLang } from "@/lib/i18n";

type Params = Promise<{ lang: string; slug: string }>;

export function generateStaticParams() {
  return LANGS.flatMap((lang) => slugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLang(lang) || !isSlug(slug)) return {};
  const c = caseStudies[slug][lang];
  return {
    title: c.title,
    description: c.lead,
    alternates: { languages: { fr: `/fr/projects/${slug}`, en: `/en/projects/${slug}` } },
  };
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { lang, slug } = await params;
  if (!isLang(lang) || !isSlug(slug)) notFound();
  return (
    <>
      <Header lang={lang} variant="case" />
      <CaseStudyView lang={lang} slug={slug} />
    </>
  );
}
