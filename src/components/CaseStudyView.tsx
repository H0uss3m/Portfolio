import Image from "next/image";
import Link from "next/link";
import { caseMeta, slugs, type Slug } from "@/content/case-meta";
import { caseStudies } from "@/content/case-studies";
import { ui, type Lang } from "@/content/ui";
import { Perf } from "./Perf";

// Square-capped strokes so the arrows match the blocky buttons; they stay visible when the label truncates.
const ARROWS = { left: "M20 12H4m7-7-7 7 7 7", right: "M4 12h16m-7-7 7 7-7 7", out: "M6 18 18 6M8 6h10v10" };
function Arrow({ dir }: { dir: keyof typeof ARROWS }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" className="size-6 flex-none md:size-7">
      <path d={ARROWS[dir]} />
    </svg>
  );
}

const btn =
  "inline-flex min-w-0 max-w-full items-center justify-center gap-3 px-4 py-2.5 font-display text-base font-bold no-underline md:px-[26px] md:py-3.5 md:text-[19px]";
const btnSolid = `${btn} bg-accent text-white`;
const btnLine = `${btn} border-2 border-ink text-ink`;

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
      <div className="mb-3.5 text-muted">{c.kicker}</div>
      <h1 className="mb-5 font-display text-[clamp(38px,7vw,68px)] font-extrabold leading-[0.95] tracking-[-0.03em] [font-stretch:75%]">
        {c.title}
      </h1>
      <p className="mb-6 max-w-[720px] text-[clamp(18px,2.4vw,20px)] text-muted">{c.lead}</p>
      {meta.visit && (
        <a
          href={meta.visit.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btnSolid} mb-10 max-md:flex`}
        >
          <span className="min-w-0 truncate">{t.visit} · {meta.visit.label}</span>
          <Arrow dir="out" />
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
              className="block w-full border border-line"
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
                  className="block w-full min-w-0 flex-[1_1_260px] border border-line"
                />
              ))}
            </div>
          )}
        </div>
      )}

      <dl className="mb-14 flex flex-wrap gap-x-10 gap-y-5 border-y border-line-strong py-6">
        {c.meta.map((m) => (
          <div key={m.k} className="min-w-0 flex-[1_1_180px]">
            <dt className="mb-1 text-muted">{m.k}</dt>
            <dd className="m-0 font-semibold">{m.v}</dd>
          </div>
        ))}
      </dl>

      <div className="mb-14 flex flex-col gap-10">
        {c.sections.map((s) => (
          <section key={s.title} className="flex flex-wrap gap-x-10 gap-y-2.5">
            <h2 className="m-0 flex-[1_1_200px] font-display text-[28px] font-extrabold tracking-[-0.015em]">{s.title}</h2>
            <p className="m-0 min-w-0 flex-[3_1_400px] text-body">{s.text}</p>
          </section>
        ))}
      </div>

      <div className="mb-14">
        <h2 className="mb-5 font-display text-[28px] font-extrabold tracking-[-0.015em]">{t.results}</h2>
        <ul className="m-0 flex list-none flex-wrap gap-4 p-0">
          {c.results.map((r) => (
            <li key={r.v + r.l} className="min-w-0 flex-[1_1_240px] bg-night p-7 text-cream">
              <div className="font-display text-[clamp(34px,6vw,44px)] font-bold leading-[1.1] tracking-[-0.02em]">{r.v}</div>
              <div className="mt-1.5 text-[15px] text-fog-light">{r.l}</div>
            </li>
          ))}
        </ul>
      </div>

      {slug === "manutan" && <Perf lang={lang} />}

      <div className="mb-14">
        <h2 className="mb-4 font-display text-[28px] font-extrabold tracking-[-0.015em]">{t.stack}</h2>
        <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0">
          {c.stack.map((s) => (
            <li key={s} className="border-b-2 border-line-strong pb-0.5">
              {s}
            </li>
          ))}
        </ul>
      </div>

      <nav aria-label="Pagination" className="flex flex-col justify-between gap-3 md:flex-row">
        <Link href={prev ? `/${lang}/projects/${prev}` : `/${lang}`} className={btnLine}>
          <Arrow dir="left" />
          <span className="min-w-0 truncate">{prev ? c.prevName : t.home}</span>
        </Link>
        <Link href={next ? `/${lang}/projects/${next}` : `/${lang}`} className={btnSolid}>
          <span className="min-w-0 truncate">{next ? `${t.next} ${c.nextName}` : t.home}</span>
          <Arrow dir="right" />
        </Link>
      </nav>
    </main>
  );
}
