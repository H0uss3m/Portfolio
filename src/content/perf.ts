import type { Lang } from "./ui";

export type PerfStrings = {
  title: string; intro: string; mobile: string; desktop: string;
  lab: string[]; m: string[]; fieldTitle: string; fieldText: string; link: string;
};

// PageSpeed Insights (Lighthouse 13.6) report for https://shop.pichon.fr/, generated 3 December 2026.
export const perfStrings: Record<Lang, PerfStrings> = {
  "fr": {
    "title": "Performance & qualité mesurées",
    "intro": "Rapport PageSpeed Insights (Lighthouse 13.6) de la boutique Pichon, généré le 3 décembre 2026.",
    "mobile": "Mobile",
    "desktop": "Ordinateur",
    "lab": [
      "Performances",
      "Accessibilité",
      "Bonnes pratiques",
      "SEO"
    ],
    "m": [
      "First Contentful Paint",
      "Largest Contentful Paint",
      "Total Blocking Time",
      "Cumulative Layout Shift",
      "Speed Index"
    ],
    "fieldTitle": "Core Web Vitals : réussis sur les données terrain",
    "fieldText": "Utilisateurs réels (Chrome, 28 jours, mobile) : LCP 1,3 s · INP 171 ms · CLS 0 · FCP 1,2 s.",
    "link": "Voir le rapport"
  },
  "en": {
    "title": "Measured performance & quality",
    "intro": "PageSpeed Insights report (Lighthouse 13.6) for the Pichon shop, generated on 3 December 2026.",
    "mobile": "Mobile",
    "desktop": "Desktop",
    "lab": [
      "Performance",
      "Accessibility",
      "Best practices",
      "SEO"
    ],
    "m": [
      "First Contentful Paint",
      "Largest Contentful Paint",
      "Total Blocking Time",
      "Cumulative Layout Shift",
      "Speed Index"
    ],
    "fieldTitle": "Core Web Vitals: passed on field data",
    "fieldText": "Real users (Chrome, 28 days, mobile): LCP 1.3 s · INP 171 ms · CLS 0 · FCP 1.2 s.",
    "link": "View the report"
  }
};

export const perfData = {
  url: "https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fshop.pichon.fr%2F",
  mobile: { scores: [83, 100, 100, 100], values: ["2,3 s", "2,3 s", "310 ms", "0", "6,8 s"] },
  desktop: { scores: [94, 100, 100, 100], values: ["0,5 s", "0,9 s", "110 ms", "0", "1,9 s"] },
};
