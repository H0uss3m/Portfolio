import Image from "next/image";
import Link from "next/link";
import { ui, type Lang } from "@/content/ui";
import { projects } from "@/content/home";

export function Projects({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <section id="projets" className="mx-auto w-full max-w-[1100px] px-5 pb-4 pt-14 md:px-10 md:pt-[88px]">
      <div className="mb-3 font-mono text-[15px] text-eyebrow">{t.projLabel}</div>
      <h2 className="mb-9 font-display text-[clamp(32px,5vw,44px)] font-bold leading-[1.1] tracking-[-0.03em]">
        {t.projTitle}
      </h2>
      <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2">
        {projects.map((p, i) => {
          const text = p[lang];
          const featured = i === 0;
          return (
            <li key={p.slug} className={featured ? "md:col-span-2" : ""}>
              <Link
                href={`/${lang}/projects/${p.slug}`}
                className={`flex h-full min-w-0 flex-col overflow-hidden rounded-[14px] border border-line bg-card no-underline transition-[transform,box-shadow] duration-150 hover:-translate-y-[3px] hover:shadow-[0_14px_34px_rgba(20,19,15,0.10)] motion-reduce:transition-none ${
                  featured ? "md:flex-row" : ""
                }`}
              >
                <div
                  className={`bg-sand ${
                    featured
                      ? "border-b border-line md:basis-[46%] md:border-b-0 md:border-r"
                      : "border-b border-line"
                  }`}
                >
                  {p.image ? (
                    <Image
                      src={p.image.src}
                      width={p.image.width}
                      height={p.image.height}
                      alt={text.alt}
                      sizes={featured ? "(min-width: 820px) 480px, 100vw" : "(min-width: 820px) 540px, 100vw"}
                      className={`block aspect-[400/220] w-full object-cover ${featured ? "md:aspect-auto md:h-full md:object-left-top" : ""}`}
                    />
                  ) : (
                    <div
                      role="img"
                      aria-label={text.alt}
                      className="flex aspect-[400/220] flex-col items-center justify-center gap-1.5 p-4 text-center"
                    >
                      <div className="font-display text-[clamp(40px,6vw,60px)] font-bold leading-none tracking-[-0.04em]">
                        {p.tile}
                      </div>
                      <div className="font-mono text-[13.5px] text-eyebrow">{text.tileSub}</div>
                    </div>
                  )}
                </div>
                <div className="flex grow flex-col gap-3 px-[26px] pb-[26px] pt-6">
                  <div className="font-mono text-[13.5px] text-eyebrow">{text.meta}</div>
                  <div className="font-display text-2xl font-bold leading-[1.15] tracking-[-0.02em] text-ink">
                    {text.title}
                  </div>
                  <p className="m-0 grow text-base text-muted">{text.text}</p>
                  <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                    {p.stack.map((s) => (
                      <li key={s} className="rounded-md border border-line-strong bg-cream px-2.5 py-1 font-mono text-sm text-body">
                        {s}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-0.5 font-semibold text-accent">{t.discover}</div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
