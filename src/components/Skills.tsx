import { ui, type Lang } from "@/content/ui";
import { techs } from "@/content/tech";

export function Skills({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <section id="stack" className="mt-16 bg-night md:mt-24 text-cream">
      <div className="mx-auto grid w-full max-w-[1100px] gap-x-10 gap-y-8 px-5 py-12 md:px-10 md:py-20 lg:grid-cols-[220px_1fr]">
        <h2 className="m-0 font-display text-[clamp(30px,4vw,40px)] font-extrabold leading-[1.05] tracking-[-0.02em]">
          {t.skillsTitle}
        </h2>
        <ul className="m-0 grid min-w-0 list-none grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-x-4 gap-y-5 p-0 md:grid-cols-[repeat(auto-fill,minmax(110px,1fr))] md:gap-y-9">
          {techs.map((tech) => (
            <li key={tech.name} className="flex min-w-0 items-center gap-3 md:flex-col md:items-start md:gap-2.5">
              <svg viewBox="0 0 24 24" role="img" aria-label={tech.name} className="size-7 flex-none fill-cream md:size-9">
                <path d={tech.path} />
              </svg>
              <span className="min-w-0 text-fog-light [overflow-wrap:anywhere]">{tech.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
