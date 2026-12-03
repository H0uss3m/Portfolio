import Image from "next/image";
import Link from "next/link";
import { caseMeta, slugs, type Slug } from "@/content/case-meta";
import { caseStudies } from "@/content/case-studies";
import { ui, type Lang } from "@/content/ui";
import { Perf } from "./Perf";

export function CaseStudyView({ lang, slug }: { lang: Lang; slug: Slug }) {
  const t = ui[lang];
  const c = caseStudies[slug][lang];
  const meta = caseMeta[slug];
  const idx = slugs.indexOf(slug);
  const prev = idx > 0 ? slugs[idx - 1] : null;
  const next = idx < slugs.length - 1 ? slugs[idx + 1] : null;
  const full = meta.shots.slice(0, meta.fullCount);
  const row = meta.shots.slice(meta.fullCount);

  return (
    <main className="mx-auto w-full max-w-[1000px] px-5 py-14 md:px-10">
      <div className="mb-3.5 font-mono text-[15px] text-eyebrow">{c.kicker}</div>
      <h1 className="mb-5 font-display text-[clamp(36px,7vw,60px)] font-bold leading-[1.04] tracking-[-0.035em]">
        {c.title}
      </h1>
      <p className="mb-6 max-w-[720px] text-[clamp(18px,2.4vw,20px)] text-muted">{c.lead}</p>
      {meta.visit && (
        <a
          href={meta.visit.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-10 inline-flex items-center gap-2.5 rounded-lg bg-accent px-[22px] py-3 font-semibold text-white no-underline [overflow-wrap:anywhere]"
        >
          {t.visit} · {meta.visit.label} <span aria-hidden="true">↗</span>
        </a>
      )}

      {meta.shots.length > 0 && (
        <div className="mb-10 flex flex-col gap-4">
          {full.map((s) => (
            <Image
              key={s.src}
              src={s.src}
              width={s.width}
              height={s.height}
              alt={c.alt}
              sizes="(min-width: 1040px) 920px, 100vw"
              className="block w-full rounded-2xl border border-line"
            />
          ))}
          {row.length > 0 && (
            <div className="flex flex-wrap gap-4">
              {row.map((s) => (
                <Image
                  key={s.src}
                  src={s.src}
                  width={s.width}
                  height={s.height}
                  alt={c.alt}
                  sizes="(min-width: 1040px) 300px, 100vw"
                  className="block w-full min-w-0 flex-[1_1_260px] rounded-xl border border-line"
                />
              ))}
            </div>
          )}
        </div>
      )}

      <dl className="mb-14 flex flex-wrap gap-x-10 gap-y-5 border-y border-line-strong py-6">
        {c.meta.map((m) => (
          <div key={m.k} className="min-w-0 flex-[1_1_180px]">
            <dt className="mb-1 font-mono text-sm text-muted">{m.k}</dt>
            <dd className="m-0 font-semibold">{m.v}</dd>
          </div>
        ))}
      </dl>

      <div className="mb-14 flex flex-col gap-10">
        {c.sections.map((s) => (
          <section key={s.title} className="flex flex-wrap gap-x-10 gap-y-2.5">
            <h2 className="m-0 flex-[1_1_200px] font-display text-[28px] font-bold tracking-[-0.02em]">{s.title}</h2>
            <p className="m-0 min-w-0 flex-[3_1_400px] text-body">{s.text}</p>
          </section>
        ))}
      </div>

      <div className="mb-14">
        <h2 className="mb-5 font-display text-[28px] font-bold tracking-[-0.02em]">{t.results}</h2>
        <ul className="m-0 flex list-none flex-wrap gap-4 p-0">
          {c.results.map((r) => (
            <li key={r.v + r.l} className="min-w-0 flex-[1_1_240px] rounded-2xl bg-ink p-7 text-cream">
              <div className="font-display text-[clamp(34px,6vw,44px)] font-bold leading-[1.1] tracking-[-0.02em]">{r.v}</div>
              <div className="mt-1.5 text-[15px] text-fog-light">{r.l}</div>
            </li>
          ))}
        </ul>
      </div>

      {slug === "manutan" && <Perf lang={lang} />}

      <div className="mb-14">
        <h2 className="mb-4 font-display text-[28px] font-bold tracking-[-0.02em]">{t.stack}</h2>
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
          {c.stack.map((s) => (
            <li key={s} className="rounded-md border border-line-strong bg-card px-3 py-1.5 font-mono text-[14.5px]">
              {s}
            </li>
          ))}
        </ul>
      </div>

      <nav aria-label="Pagination" className="flex flex-wrap justify-between gap-3 max-md:[&>a]:flex-[1_1_100%] max-md:[&>a]:text-center">
        {prev ? (
          <Link
            href={`/${lang}/projects/${prev}`}
            className="rounded-lg border-[1.5px] border-ink px-[26px] py-3.5 font-semibold no-underline"
          >
            ← {c.prevName}
          </Link>
        ) : (
          <Link href={`/${lang}`} className="rounded-lg border-[1.5px] border-ink px-[26px] py-3.5 font-semibold no-underline">
            ← {t.home}
          </Link>
        )}
        {next ? (
          <Link
            href={`/${lang}/projects/${next}`}
            className="rounded-lg bg-accent px-[26px] py-3.5 font-semibold text-white no-underline"
          >
            {t.next} {c.nextName} →
          </Link>
        ) : (
          <Link href={`/${lang}`} className="rounded-lg bg-accent px-[26px] py-3.5 font-semibold text-white no-underline">
            {t.home} →
          </Link>
        )}
      </nav>
    </main>
  );
}
