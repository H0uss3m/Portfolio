import Image from "next/image";
import { ui, type Lang } from "@/content/ui";
import { heroStack, site } from "@/content/home";

export function Hero({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <section id="accueil" className="mx-auto w-full max-w-[1100px] px-5 py-14 md:px-10">
      <div className="flex flex-wrap items-center justify-between gap-10">
        <div className="min-w-0 basis-full md:flex-[1_1_460px]">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-card px-3.5 py-1.5 text-sm font-medium">
            <span className="size-[9px] rounded-full bg-ok" aria-hidden="true" />
            {t.status}
          </div>
          <div className="mb-3 font-mono text-[15px] text-eyebrow">{t.role}</div>
          <h1 className="mb-5 font-display text-[clamp(38px,7vw,68px)] font-bold leading-none tracking-[-0.04em] [overflow-wrap:anywhere]">
            <span className="block">Houssem</span>
            <span className="block">BEN MUSTAPHA</span>
          </h1>
          <p className="mb-7 max-w-[600px] text-[clamp(18px,2.4vw,21px)] text-body">{t.heroLead}</p>
          <div className="mb-7 flex flex-wrap gap-3">
            <a href="#projets" className="rounded-lg bg-accent px-[26px] py-3.5 font-semibold text-white no-underline">
              {t.ctaWork}
            </a>
            <a
              href={site.cv}
              target="_blank"
              rel="noopener"
              className="rounded-lg border-[1.5px] border-accent px-[26px] py-3.5 font-semibold text-accent no-underline"
            >
              {t.cvLabel} ↓
            </a>
          </div>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {heroStack.map((s) => (
              <li key={s} className="rounded-md bg-sand px-3 py-[5px] font-mono text-sm">
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto hidden min-w-0 flex-[0_1_300px] justify-center md:flex">
          <Image
            src="/images/portrait.jpg"
            alt={t.photoAlt}
            width={620}
            height={620}
            priority
            className="aspect-square w-[clamp(180px,34vw,280px)] rounded-full bg-[#d9d2be] object-cover"
          />
        </div>
      </div>
    </section>
  );
}
