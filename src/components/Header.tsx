"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Burger, Chevron, FlagEn, FlagFr } from "./icons";
import { LANGS, ui, type Lang } from "@/content/ui";

const LANG_NAMES: Record<Lang, string> = { fr: "Français", en: "English" };

function Flag({ lang }: { lang: Lang }) {
  return lang === "fr" ? <FlagFr /> : <FlagEn />;
}

function LangMenu({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || `/${lang}`;
  const t = ui[lang];
  const hrefFor = (target: Lang) => pathname.replace(/^\/(fr|en)(?=\/|$)/, `/${target}`);

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={t.langLabel}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border-[1.5px] border-ink bg-cream px-3 text-[15px] font-semibold text-ink"
      >
        <Flag lang={lang} />
        <span>{lang.toUpperCase()}</span>
        <Chevron />
      </button>
      {open && (
        <>
          <button
            type="button"
            aria-label={t.close}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 cursor-default border-0 bg-transparent p-0"
          />
          <div
            role="menu"
            className="absolute right-0 top-[calc(100%+6px)] z-50 flex min-w-40 flex-col gap-0.5 rounded-[10px] border border-line-strong bg-card p-1.5 shadow-[0_12px_32px_rgba(20,19,15,0.14)]"
          >
            {LANGS.map((l) => (
              <Link
                key={l}
                href={hrefFor(l)}
                role="menuitemradio"
                aria-checked={l === lang}
                hrefLang={l}
                onClick={() => setOpen(false)}
                className={`flex min-h-11 items-center gap-2.5 rounded-md px-3 text-[15px] font-medium text-ink no-underline ${
                  l === lang ? "bg-line-soft" : "hover:bg-sand"
                }`}
              >
                <Flag lang={l} />
                <span>{LANG_NAMES[l]}</span>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Brand({ lang }: { lang: Lang }) {
  return (
    <Link
      href={`/${lang}`}
      className="whitespace-nowrap py-2 font-display text-[clamp(15px,4.6vw,21px)] font-bold tracking-[-0.02em] no-underline"
    >
      <span className="max-[480px]:hidden">Houssem BEN MUSTAPHA</span>
      <span className="hidden max-[480px]:inline">Houssem B.M.</span>
      <span className="text-accent">.</span>
    </Link>
  );
}

export function Header({ lang, variant, wide = false }: { lang: Lang; variant: "home" | "case"; wide?: boolean }) {
  const t = ui[lang];
  const [menu, setMenu] = useState(false);
  const wrap = `mx-auto w-full ${wide ? "max-w-[1100px]" : "max-w-[1000px]"} px-5 md:px-10`;

  const links = [
    { href: "#projets", label: t.navProjects },
    { href: "#experience", label: t.navExp },
    { href: "#stack", label: t.navSkills },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-header-line bg-cream">
      <nav aria-label={t.navLabel} className={`${wrap} flex items-center justify-between gap-3 py-2`}>
        <Brand lang={lang} />
        <div className="flex items-center gap-4 md:gap-5">
          {variant === "home" ? (
            <>
              <div className="hidden items-center gap-[22px] text-[15px] font-medium md:flex">
                {links.map((l) => (
                  <a key={l.href} href={l.href} className="py-3 no-underline hover:underline">
                    {l.label}
                  </a>
                ))}
              </div>
              <LangMenu lang={lang} />
              <a
                href="#contact"
                className="hidden rounded-lg bg-accent px-5 py-2.5 text-[15px] font-semibold text-white no-underline md:block"
              >
                {t.navContact}
              </a>
              <button
                type="button"
                aria-label={t.menu}
                aria-expanded={menu}
                onClick={() => setMenu((v) => !v)}
                className="flex size-11 cursor-pointer items-center justify-center rounded-lg border-[1.5px] border-ink bg-transparent md:hidden"
              >
                <Burger />
              </button>
            </>
          ) : (
            <>
              <Link
                href={`/${lang}#projets`}
                aria-label={t.back}
                className="flex min-h-11 items-center gap-1.5 text-[15px] font-medium no-underline hover:underline"
              >
                <span aria-hidden="true">←</span>
                <span className="max-md:hidden">{t.back}</span>
              </Link>
              <LangMenu lang={lang} />
            </>
          )}
        </div>
      </nav>
      {variant === "home" && menu && (
        <div className={`${wrap} flex flex-col border-t border-header-line pb-4 md:hidden`}>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenu(false)}
              className="border-b border-line-soft py-3.5 font-medium no-underline"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenu(false)}
            className="mt-3 rounded-lg bg-accent px-5 py-3.5 text-center font-semibold text-white no-underline"
          >
            {t.navContact}
          </a>
        </div>
      )}
    </header>
  );
}
