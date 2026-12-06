import Image from "next/image";
import Link from "next/link";
import { ui, type Lang } from "@/content/ui";
import { projects } from "@/content/home";

export function Projects({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <section id="projets" className="mx-auto w-full max-w-[1100px] px-5 pt-16 md:px-10 md:pt-24">
      <div className="grid gap-x-10 gap-y-8 lg:grid-cols-[220px_1fr]">
        <h2 className="m-0 font-display text-[clamp(30px,4vw,40px)] font-extrabold leading-[1.05] tracking-[-0.02em] lg:sticky lg:top-24 lg:self-start">
          {t.projTitle}
        </h2>
        <ul className="m-0 flex min-w-0 list-none flex-col gap-16 p-0">
          {projects.map((p) => {
            const text = p[lang];
            return (
              <li key={p.slug}>
                <Link
                  href={`/${lang}/projects/${p.slug}`}
                  className="group grid min-w-0 items-start gap-6 no-underline md:grid-cols-[1fr_1fr] md:gap-8"
                >
                  <div>
                    {p.image ? (
                      <Image
                        src={p.image.src}
                        width={p.image.width}
                        height={p.image.height}
                        alt={text.alt}
                        sizes="(min-width: 1024px) 400px, 100vw"
                        className="block aspect-[400/260] w-full object-cover object-left-top"
                      />
                    ) : (
                      <div
                        role="img"
                        aria-label={text.alt}
                        className="flex aspect-[400/260] flex-col items-start justify-end gap-1 bg-night p-5 text-cream"
                      >
                        <div className="font-display text-[clamp(44px,7vw,72px)] font-extrabold leading-none tracking-[-0.03em] [font-stretch:75%]">
                          {p.tile}
                        </div>
                        <div className="text-fog">{text.tileSub}</div>
                      </div>
                    )}
                  </div>
                  <div className="flex min-w-0 flex-col gap-3">
                    <div className="text-muted">{text.meta}</div>
                    <h3 className="m-0 font-display text-[clamp(26px,3vw,32px)] font-bold leading-[1.1] tracking-[-0.015em] text-ink group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
                      {text.title}
                    </h3>
                    <p className="m-0 text-body">{text.text}</p>
                    <p className="m-0 text-muted">{p.stack.join(", ")}</p>
                    <span className="font-display font-bold text-accent">{t.discover.replace(" →", "")}</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
