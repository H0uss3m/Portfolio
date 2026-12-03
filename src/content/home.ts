import type { Lang } from "./ui";

export type ProjectCard = {
  slug: string;
  stack: string[];
  image?: { src: string; width: number; height: number };
  tile?: string;
  fr: ProjectCardText;
  en: ProjectCardText;
};
export type ProjectCardText = { meta: string; title: string; text: string; alt: string; tileSub?: string };

export const projects: ProjectCard[] = [
  {
    "slug": "manutan",
    "stack": [
      "Next.js 15",
      "React 19",
      "Turborepo",
      "commercetools"
    ],
    "image": {
      "src": "/images/pichon-home.jpg",
      "width": 1400,
      "height": 875
    },
    "fr": {
      "meta": "Devsling · Manutan · depuis 2024",
      "title": "Refonte e-commerce Manutan",
      "text": "Trois équipes, un même socle : Offre (catalogue, Core Web Vitals, RGAA), Customer (authentification NextAuth, inscription par SIRET) puis Checkout (commande, paiement, workflows d'approbation).",
      "alt": "Aperçu d'une boutique en ligne"
    },
    "en": {
      "meta": "Devsling · Manutan · since 2024",
      "title": "Manutan e-commerce rebuild",
      "text": "Three teams, one foundation: Offer (catalogue, Core Web Vitals, RGAA), Customer (NextAuth authentication, SIRET sign-up) then Checkout (orders, payment, approval workflows).",
      "alt": "Preview of an online shop"
    }
  },
  {
    "slug": "reals",
    "stack": [
      "React 18",
      "TypeScript",
      "Zustand",
      "TailwindCSS"
    ],
    "image": {
      "src": "/images/reals-cover.jpg",
      "width": 1400,
      "height": 843
    },
    "fr": {
      "meta": "EWM · 2021–2024",
      "title": "REALS · CRM immobilier",
      "text": "CRM conçu avec des agences de Suisse romande : biens, contacts et ventes dans une seule interface, vue en arborescence animée (drag & drop) et gestion des rôles.",
      "alt": "Aperçu d'une interface de gestion"
    },
    "en": {
      "meta": "EWM · 2021–2024",
      "title": "REALS · real-estate CRM",
      "text": "CRM built with agencies in French-speaking Switzerland: properties, contacts and sales in one interface, animated drag & drop tree view and role management.",
      "alt": "Preview of a management interface"
    }
  },
  {
    "slug": "rept",
    "stack": [
      "React",
      "Next.js",
      "SWR",
      "framer-motion"
    ],
    "tile": "REPT",
    "fr": {
      "meta": "EWM · 2021–2024",
      "title": "REPT · sites de promotion immobilière",
      "text": "Deux applications pour générer le site d'une promotion et gérer ses templates, avec mises à jour en temps réel.",
      "alt": "Aperçu d'un site de promotion immobilière",
      "tileSub": "Générateur de sites"
    },
    "en": {
      "meta": "EWM · 2021–2024",
      "title": "REPT · property-development sites",
      "text": "Two applications to generate a development's website and manage its templates, with real-time updates.",
      "alt": "Preview of a property-development website",
      "tileSub": "Site generator"
    }
  },
  {
    "slug": "seenk",
    "stack": [
      "React",
      "TypeScript",
      "Redux",
      "TailwindCSS"
    ],
    "tile": "Seenk",
    "fr": {
      "meta": "EWM · 2021–2024",
      "title": "Seenk · services d'assurance",
      "text": "Application pour un cabinet d'assurances suisse : notifications en temps réel, groupes familiaux et signature en ligne de documents.",
      "alt": "Aperçu de deux écrans d'application",
      "tileSub": "Assurance"
    },
    "en": {
      "meta": "EWM · 2021–2024",
      "title": "Seenk · insurance services",
      "text": "App for a Swiss insurance firm: real-time notifications, family groups and online document signing.",
      "alt": "Preview of two app screens",
      "tileSub": "Insurance"
    }
  },
  {
    "slug": "chateau-de-la-barre",
    "stack": [
      "Next.js",
      "Strapi",
      "GSAP",
      "TypeScript"
    ],
    "image": {
      "src": "/images/chateau-site.jpg",
      "width": 1400,
      "height": 875
    },
    "fr": {
      "meta": "EWM · 2021–2024",
      "title": "Château de la Barre",
      "text": "Site vitrine haut de gamme réalisé seul en full stack : animations GSAP, API Strapi, multi-langues.",
      "alt": "Aperçu d'un site vitrine"
    },
    "en": {
      "meta": "EWM · 2021–2024",
      "title": "Château de la Barre",
      "text": "High-end showcase site built solo as full stack: GSAP animations, Strapi API, multi-language.",
      "alt": "Preview of a showcase website"
    }
  }
];

export type Job = {
  company: string;
  mono: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  logoScale: string;
  href: string;
  fr: { period: string; role: string; text: string };
  en: { period: string; role: string; text: string };
};

export const jobs: Job[] = [
  {
    "company": "Manutan",
    "mono": "M",
    "logo": "/images/logo-manutan.png",
    "logoWidth": 441,
    "logoHeight": 443,
    "logoScale": "100%",
    "href": "https://www.manutan-group.com",
    "fr": {
      "period": "Mars 2024 — aujourd'hui",
      "role": "Développeur front-end Next.js / React · Consultant Devsling",
      "text": "Refonte e-commerce B2B/B2C du groupe Manutan (filiale Pichon) dans un monorepo Turborepo, au sein des équipes Offre, Customer puis Checkout : catalogue, authentification, tunnel de paiement, Core Web Vitals, RGAA, revues de code quotidiennes et accompagnement de deux alternants."
    },
    "en": {
      "period": "March 2024 — present",
      "role": "Next.js / React front-end developer · Devsling consultant",
      "text": "B2B/B2C e-commerce rebuild for the Manutan group (Pichon subsidiary) in a Turborepo monorepo, across the Offer, Customer and then Checkout teams: catalogue, authentication, payment funnel, Core Web Vitals, RGAA, daily code reviews and mentoring of two apprentices."
    }
  },
  {
    "company": "EWM",
    "mono": "EWM",
    "logo": "/images/logo-ewm.svg",
    "logoWidth": 91,
    "logoHeight": 24,
    "logoScale": "100%",
    "href": "https://ewm.swiss",
    "fr": {
      "period": "Juin 2021 — Janvier 2024",
      "role": "Développeur front-end React.js / Next.js",
      "text": "REALS (CRM immobilier), REPT (générateur de sites pour promotions immobilières), Seenk (application d'assurances pour un cabinet suisse) et Château de la Barre (site vitrine full stack avec animations GSAP et Strapi)."
    },
    "en": {
      "period": "June 2021 — January 2024",
      "role": "React.js / Next.js front-end developer",
      "text": "REALS (real-estate CRM), REPT (website generator for property developments), Seenk (insurance app for a Swiss firm) and Château de la Barre (full-stack showcase site with GSAP animations and Strapi)."
    }
  },
  {
    "company": "MobilePowered",
    "mono": "MP",
    "logo": "/images/logo-mobilepowered.png",
    "logoWidth": 936,
    "logoHeight": 180,
    "logoScale": "78%",
    "href": "https://www.linkedin.com/company/mobile-powered/",
    "fr": {
      "period": "Février 2019 — Mars 2020",
      "role": "Développeur front-end React.js",
      "text": "Application de gestion des enjeux stratégiques pour la Banque de France (React, Redux, drag & drop) et applications de statistiques de consommation pour un opérateur téléphonique (BBZ)."
    },
    "en": {
      "period": "February 2019 — March 2020",
      "role": "React.js front-end developer",
      "text": "Strategic issues management app for the Banque de France (React, Redux, drag & drop) and consumption statistics apps for a telecom operator (BBZ)."
    }
  }
];

export const heroStack = ["React", "Next.js", "TypeScript", "TailwindCSS"];

export const site = {
  email: "hossem.benmustapha@gmail.com",
  linkedin: "https://linkedin.com/in/houssem-ben-mustapha-00a8b1121",
  github: "https://github.com/H0uss3m",
  cv: "/docs/CV-Houssem-Ben-Mustapha.pdf",
};

export function textOf<T>(item: { fr: T; en: T }, lang: Lang): T {
  return item[lang];
}
