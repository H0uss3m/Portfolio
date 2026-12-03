import { ui, type Lang } from "@/content/ui";
import { site } from "@/content/home";
import { CopyEmail } from "./CopyEmail";

const outline =
  "rounded-lg border-[1.5px] border-white px-3 py-3.5 text-center font-semibold text-white no-underline lg:px-[26px]";

export function Contact({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <section id="contact" className="mx-auto w-full max-w-[1100px] px-5 pb-12 pt-[88px] md:px-10">
      <div className="rounded-[20px] bg-accent px-[22px] py-8 text-white md:px-12 md:py-14">
        <h2 className="mb-3 max-w-[760px] font-display text-[clamp(32px,5vw,44px)] font-bold leading-[1.1] tracking-[-0.03em]">
          {t.contactTitle}
        </h2>
        <p className="mb-7 max-w-[560px] text-lg">{t.contactText}</p>
        {/* Below desktop: full-width email and CV, then GitHub and LinkedIn in two equal columns. */}
        <div className="grid grid-cols-2 gap-3 lg:flex lg:flex-wrap">
          <CopyEmail lang={lang} variant="button" />
          <a href={site.cv} target="_blank" rel="noopener" className={`col-span-2 ${outline}`}>
            {t.cvLabel} ↓
          </a>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className={outline}>
            GitHub
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={outline}>
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
