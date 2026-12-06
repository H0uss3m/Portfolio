import { ui, type Lang } from "@/content/ui";
import { jobs } from "@/content/home";

export function Experience({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <section id="experience" className="mx-auto w-full max-w-[1100px] px-5 pt-16 md:px-10 md:pt-24">
      <div className="grid gap-x-10 gap-y-8 lg:grid-cols-[220px_1fr]">
        <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <h2 className="mb-3 mt-0 font-display text-[clamp(30px,4vw,40px)] font-extrabold leading-[1.05] tracking-[-0.02em]">
            {t.expTitle}
          </h2>
          <p className="m-0 text-muted">{t.expIntro}</p>
        </div>
        <ol className="m-0 flex min-w-0 list-none flex-col gap-10 p-0">
          {jobs.map((j) => {
            const text = j[lang];
            return (
              <li key={j.company} className="grid min-w-0 gap-x-8 gap-y-1 md:grid-cols-[170px_1fr]">
                <div className="min-w-0 text-muted md:pt-2">{text.period}</div>
                <div className="min-w-0">
                  <h3 className="m-0 font-display text-[28px] font-bold leading-[1.1] tracking-[-0.015em]">
                    <a
                      href={j.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex max-w-full items-center gap-2 text-accent underline decoration-2 underline-offset-4 hover:bg-accent hover:text-white hover:no-underline"
                    >
                      <span className="min-w-0 truncate">{j.company}</span>
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" className="size-5 flex-none">
                        <path d="M6 18 18 6M8 6h10v10" />
                      </svg>
                      <span className="sr-only">(nouvel onglet)</span>
                    </a>
                  </h3>
                  <div className="mb-2 mt-1 italic text-body">{text.role}</div>
                  <p className="m-0 text-body">{text.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
