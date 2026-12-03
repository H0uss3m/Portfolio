import { perfData, perfStrings } from "@/content/perf";
import type { Lang } from "@/content/ui";

function score(v: number, label: string) {
  const ok = v >= 90;
  const mid = v >= 50 && v < 90;
  return {
    v,
    label,
    deg: `${Math.round(v * 3.6)}deg`,
    color: ok ? "#0CCE6B" : mid ? "#FFA400" : "#FF4E42",
    bg: ok ? "#E6F9EE" : mid ? "#FFF4E0" : "#FFE9E7",
    text: ok ? "#0A6B38" : mid ? "#9A5200" : "#B3261E",
  };
}

export function Perf({ lang }: { lang: Lang }) {
  const f = perfStrings[lang];
  const num = (x: string) => (lang === "en" ? x.replace(",", ".") : x);
  const devices = [
    { name: f.mobile, ...perfData.mobile },
    { name: f.desktop, ...perfData.desktop },
  ];

  return (
    <div className="mb-14">
      <h2 className="mb-2 font-display text-[28px] font-bold tracking-[-0.02em]">{f.title}</h2>
      <p className="mb-6 max-w-[720px] text-muted">{f.intro}</p>
      <div className="mb-4 flex flex-wrap gap-4">
        {devices.map((d) => (
          <section
            key={d.name}
            aria-label={d.name}
            className="min-w-0 flex-[1_1_360px] rounded-2xl border border-line bg-card p-6"
          >
            <h3 className="mb-5 mt-0 font-mono text-sm font-semibold uppercase tracking-[0.04em] text-muted">
              {d.name}
            </h3>
            <ul className="mb-6 flex list-none flex-wrap gap-x-3 gap-y-4 p-0">
              {d.scores.map((v, i) => {
                const s = score(v, f.lab[i]);
                return (
                  <li key={f.lab[i]} className="flex min-w-[72px] flex-[1_1_72px] flex-col items-center gap-2 text-center">
                    <div
                      role="img"
                      aria-label={`${s.label} : ${s.v} / 100`}
                      className="flex size-16 items-center justify-center rounded-full"
                      style={{ background: `conic-gradient(${s.color} ${s.deg}, #E4DECF 0)` }}
                    >
                      <div
                        className="flex size-[52px] items-center justify-center rounded-full font-mono text-xl font-bold"
                        style={{ background: s.bg, color: s.text }}
                      >
                        {s.v}
                      </div>
                    </div>
                    <div className="text-[13.5px] leading-tight text-body">{s.label}</div>
                  </li>
                );
              })}
            </ul>
            <dl className="m-0 flex flex-col">
              {f.m.map((k, i) => (
                <div key={k} className="flex justify-between gap-4 border-t border-line-soft py-2.5">
                  <dt className="text-[15px] text-muted">{k}</dt>
                  <dd className="m-0 font-mono text-[15px] font-semibold">{num(d.values[i])}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-2xl bg-ink px-6 py-5 text-cream">
        <div className="min-w-0 flex-[1_1_300px]">
          <div className="font-display text-xl font-bold">{f.fieldTitle}</div>
          <div className="mt-1 text-[15px] text-fog-light">{f.fieldText}</div>
        </div>
        <a
          href={perfData.url}
          target="_blank"
          rel="noopener noreferrer"
          className="whitespace-nowrap rounded-lg border-[1.5px] border-cream px-[18px] py-2.5 font-semibold text-cream no-underline"
        >
          {f.link} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}
