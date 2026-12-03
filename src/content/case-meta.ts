// Per-project extras that are not translated: external link, screenshots, order.
export type Shot = { src: string; width: number; height: number };

export type CaseMeta = {
  visit?: { href: string; label: string };
  /** Screenshots: the first `fullCount` are shown full width, the rest in a row. */
  shots: Shot[];
  fullCount: number;
};

const shot = (name: string, width: number, height: number): Shot => ({
  src: `/images/${name}`,
  width,
  height,
});

export const slugs = ["manutan", "reals", "rept", "seenk", "chateau-de-la-barre"] as const;
export type Slug = (typeof slugs)[number];

export const caseMeta: Record<Slug, CaseMeta> = {
  manutan: {
    visit: { href: "https://shop.pichon.fr/", label: "shop.pichon.fr" },
    shots: [shot("pichon-home.jpg", 1400, 875), shot("pichon-categories.jpg", 1400, 875)],
    fullCount: 2,
  },
  reals: {
    visit: { href: "https://ewm.swiss/fr/projects/reals", label: "ewm.swiss/fr/projects/reals" },
    shots: [
      shot("reals-cover.jpg", 1400, 843),
      shot("reals-2.jpg", 1400, 843),
      shot("reals-3.jpg", 1400, 843),
      shot("reals-4.jpg", 1400, 843),
    ],
    fullCount: 1,
  },
  rept: {
    visit: { href: "https://square-gambetta.ch/", label: "square-gambetta.ch" },
    shots: [],
    fullCount: 0,
  },
  seenk: { shots: [], fullCount: 0 },
  "chateau-de-la-barre": {
    visit: { href: "https://www.chateaudelabarre.com/fr", label: "chateaudelabarre.com" },
    shots: [
      shot("chateau-site.jpg", 1400, 875),
      shot("chateau-hero.jpg", 1400, 1049),
      shot("chateau-suites.jpg", 1400, 875),
      shot("chateau-pool.jpg", 1400, 1050),
    ],
    fullCount: 1,
  },
};

export function isSlug(value: string): value is Slug {
  return (slugs as readonly string[]).includes(value);
}
