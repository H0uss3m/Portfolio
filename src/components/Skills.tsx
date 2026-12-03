import { ui, type Lang } from "@/content/ui";
import { techs } from "@/content/tech";

export function Skills({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <section id="stack" className="mt-[88px] bg-ink text-cream">
      <div className="mx-auto w-full max-w-[1100px] px-5 py-[72px] md:px-10">
        <div className="mb-3 font-mono text-[15px] text-sky">{t.skillsLabel}</div>
        <h2 className="mb-8 font-display text-[clamp(32px,5vw,44px)] font-bold leading-[1.1] tracking-[-0.03em]">
          {t.skillsTitle}
        </h2>
        <ul className="techgrid">
          {techs.map((tech) => (
            <li
              key={tech.name}
              className="tech"
              tabIndex={0}
              style={{ "--brand": tech.brand } as React.CSSProperties}
            >
              <svg viewBox="0 0 24 24" role="img" aria-label={tech.name}>
                <path d={tech.path} />
              </svg>
              <span className="techname">{tech.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
