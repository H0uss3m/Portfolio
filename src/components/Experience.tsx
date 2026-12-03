import Image from "next/image";
import { ui, type Lang } from "@/content/ui";
import { jobs } from "@/content/home";

export function Experience({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <section id="experience" className="mx-auto w-full max-w-[1100px] px-5 pb-4 pt-14 md:px-10 md:pt-[88px]">
      <div className="flex flex-wrap gap-x-16 gap-y-8">
        <div className="min-w-0 flex-[1_1_260px] md:sticky md:top-[104px] md:self-start">
          <div className="mb-3 font-mono text-[15px] text-eyebrow">{t.expLabel}</div>
          <h2 className="mb-4 font-display text-[clamp(32px,5vw,44px)] font-bold leading-[1.1] tracking-[-0.03em]">
            {t.expTitle}
          </h2>
          <p className="m-0 max-w-[340px] text-muted">{t.expIntro}</p>
        </div>
        <ol className="m-0 flex min-w-0 flex-[2_1_460px] list-none flex-col gap-5 p-0">
          {jobs.map((j) => {
            const text = j[lang];
            return (
              <li key={j.company}>
                <article className="flex flex-wrap items-start gap-x-7 gap-y-5 rounded-[20px] border border-line bg-card p-7">
                  <a
                    href={j.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={j.company}
                    className="box-border flex h-24 w-40 flex-none items-center justify-center overflow-hidden rounded-[18px] border border-line-soft bg-white px-[18px] py-3.5 transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(20,19,15,0.14)] motion-reduce:transition-none"
                  >
                    <Image
                      src={j.logo}
                      alt={j.company}
                      width={j.logoWidth}
                      height={j.logoHeight}
                      style={{ width: j.logoScale, height: "100%" }}
                      className="block object-contain"
                    />
                  </a>
                  <div className="min-w-0 flex-[1_1_280px]">
                    <h3 className="m-0 font-display text-[28px] font-bold leading-[1.15] tracking-[-0.02em]">
                      {j.company}
                    </h3>
                    <div className="mb-2.5 mt-1 font-mono text-[14.5px] text-muted">{text.period}</div>
                    <div className="mb-2 font-semibold text-body">{text.role}</div>
                    <p className="m-0 max-w-[680px] text-body">{text.text}</p>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
