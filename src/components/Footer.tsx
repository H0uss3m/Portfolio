import { ui, type Lang } from "@/content/ui";
import { site } from "@/content/home";
import { CopyEmail } from "./CopyEmail";

const link = "py-2.5 no-underline hover:underline";

export function Footer({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <footer className="mt-6 bg-ink text-cream">
      <div className="mx-auto w-full max-w-[1100px] px-5 pb-8 pt-12 md:px-10">
        <div className="flex flex-wrap justify-between gap-x-16 gap-y-8">
          <div className="min-w-0 flex-[1_1_260px]">
            <div className="font-display text-2xl font-bold tracking-[-0.02em]">Houssem Ben Mustapha</div>
            <div className="mt-1.5 font-mono text-[14.5px] text-fog">{t.role}</div>
          </div>
          <nav aria-label={t.footNav} className="flex flex-col gap-0.5">
            <a className={link} href="#projets">{t.navProjects}</a>
            <a className={link} href="#experience">{t.navExp}</a>
            <a className={link} href="#stack">{t.navSkills}</a>
            <a className={link} href="#contact">{t.navContact}</a>
          </nav>
          <div className="flex min-w-0 max-w-full flex-col items-start gap-0.5">
            <CopyEmail lang={lang} variant="link" />
            <a className={link} href={site.cv} target="_blank" rel="noopener">{t.cvLabel}</a>
            <a className={link} href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className={link} href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap justify-between gap-x-6 gap-y-3 border-t border-night-line pt-5 text-[14.5px] text-fog">
          <span>{t.footer}</span>
          <a className="py-1.5 no-underline hover:underline" href="#accueil">{t.backTop} ↑</a>
        </div>
      </div>
    </footer>
  );
}
