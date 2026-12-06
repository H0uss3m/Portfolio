import { ui, type Lang } from "@/content/ui";
import { site } from "@/content/home";
import { CopyEmail } from "./CopyEmail";

const outline =
  "border-2 border-ink px-3 py-2.5 text-center font-display text-base font-bold text-ink no-underline lg:px-[26px] lg:py-3.5 lg:text-[19px]";

export function Contact({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <section id="contact" className="mx-auto w-full max-w-[1100px] px-5 pb-20 pt-24 md:px-10">
      <div>
        <h2 className="mb-5 max-w-[12em] font-display text-[clamp(40px,8vw,88px)] font-extrabold leading-[0.95] tracking-[-0.03em] [font-stretch:75%]">
          {t.contactTitle}
        </h2>
        <p className="mb-8 max-w-[34em] text-xl">{t.contactText}</p>
        {/* Below desktop: full-width email and CV, then GitHub and LinkedIn in two equal columns. */}
        <div className="grid grid-cols-2 gap-3 lg:flex lg:flex-wrap">
          <CopyEmail lang={lang} variant="button" />
          <a href={site.cv} target="_blank" rel="noopener" className={`col-span-2 ${outline}`}>
            {t.cvLabel}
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
