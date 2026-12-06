import Image from "next/image";
import { ui, type Lang } from "@/content/ui";
import { site } from "@/content/home";

export function Hero({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <section id="accueil" className="mx-auto w-full max-w-[1100px] px-5 pb-14 pt-8 md:px-10 md:pt-14">
      <h1 className="m-0 font-display text-[clamp(40px,14.5vw,172px)] font-extrabold leading-[0.84] tracking-[-0.035em] [font-stretch:75%] [overflow-wrap:anywhere]">
        <span className="block">Houssem</span>
        <span className="block">Ben Mustapha</span>
      </h1>
      <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-[1fr_380px] md:gap-x-14">
        <div className="min-w-0">
          <p className="mb-5 font-display text-lg font-bold text-accent">{t.status}</p>
          <p className="mb-8 max-w-[34em] text-[clamp(21px,2.6vw,25px)] leading-[1.45]">{t.heroLead}</p>
          <div className="mb-6 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href="#projets" className="bg-ink px-6 py-2.5 text-base font-display font-bold text-cream md:px-7 md:py-3.5 md:text-[19px] no-underline">
              {t.ctaWork}
            </a>
            <a href={site.cv} target="_blank" rel="noopener" className="font-display font-bold text-ink underline decoration-2 underline-offset-4">
              {t.cvLabel}
            </a>
          </div>
          <p className="m-0 text-muted">{t.role}</p>
        </div>
        <div className="order-first min-w-0 md:order-last">
          <Image
            src="/images/portrait.webp"
            alt={t.photoAlt}
            width={1254}
            height={1254}
            sizes="(min-width: 820px) 380px, 100vw"
            priority
            className="aspect-[4/3] w-full bg-sand object-cover object-[50%_20%] md:aspect-square"
          />
        </div>
      </div>
    </section>
  );
}
