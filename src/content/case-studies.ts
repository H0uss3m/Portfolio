import type { Lang } from "./ui";

export type CaseStudy = {
  kicker: string;
  title: string;
  lead: string;
  alt: string;
  meta: { k: string; v: string }[];
  sections: { title: string; text: string }[];
  results: { v: string; l: string }[];
  stack: string[];
  prevName?: string;
  nextName?: string;
};

export const caseStudies: Record<string, Record<Lang, CaseStudy>> = {
  "manutan": {
    "fr": {
      "kicker": "Étude de cas 01 · Manutan",
      "title": "Manutan · refonte e-commerce B2B/B2C",
      "lead": "Refonte de l'écosystème e-commerce du groupe Manutan pour la filiale Pichon, dans un monorepo Turborepo (sites Pichon et Manutan France, design system et services partagés). Trois équipes, un même socle réutilisable par toutes les filiales.",
      "alt": "Aperçu de la boutique en ligne Pichon",
      "meta": [
        {
          "k": "Rôle",
          "v": "Développeur front-end Next.js / React"
        },
        {
          "k": "Période",
          "v": "Mars 2024 — en cours"
        },
        {
          "k": "Cadre",
          "v": "Mission Devsling · Manutan – Pichon"
        },
        {
          "k": "Équipes",
          "v": "Offre, Customer, Checkout (5 à 7 développeurs)"
        }
      ],
      "sections": [
        {
          "title": "Équipe Offre",
          "text": "Mars 2024 – Janv. 2025, 5 développeurs. Pages produits, catalogue, accessibilité et performance : filtres (marques, prix, catégories), cartes produit, pages de détail, stocks et disponibilités, intégration du CMS Contentful. Core Web Vitals (image LCP prioritaire, streaming avec Suspense, skeletons contre le décalage de mise en page), tracking Google Tag Manager avec consentement OneTrust et suivi RGAA."
        },
        {
          "title": "Équipe Customer",
          "text": "Janv. 2025 – Sept. 2025, 6 développeurs. Authentification et pages profil pour les clients B2C et B2B : nouveau flow NextAuth et inscription par stepper multi-étapes avec recherche et création d'organisation par SIRET, avec des contextes B2C/B2B selon le rôle."
        },
        {
          "title": "Équipe Checkout",
          "text": "Oct. 2025 – aujourd'hui, 7 développeurs. Création de la commande, enrichissement des données et workflows liés aux rôles. Refonte du panier en composants réutilisables avec règles métier isolées, pages de checkout en Next.js 15 (Server Components, Server Actions), tunnel de paiement par carte (tokenisation Ingenico, 3-D Secure), PayPal et mandat administratif sur commercetools, workflows d'approbation et regroupement des commandes."
        },
        {
          "title": "Au quotidien",
          "text": "Ingénierie assistée par IA (Claude, Cursor) cadrée par des règles d'équipe versionnées, relectures de code quotidiennes sur l'ensemble du projet, pair programming avec deux alternants et participation aux PI Planning SAFe."
        }
      ],
      "results": [
        {
          "v": "3",
          "l": "équipes traversées : Offre, Customer, Checkout"
        },
        {
          "v": "5 à 7",
          "l": "développeurs par équipe"
        },
        {
          "v": "B2B + B2C",
          "l": "parcours pour deux types de clients"
        }
      ],
      "stack": [
        "Next.js 14/15",
        "React 18/19",
        "TypeScript",
        "TailwindCSS",
        "Turborepo",
        "commercetools",
        "Contentful",
        "NextAuth",
        "Vitest",
        "React Testing Library",
        "Ingenico",
        "Jenkins",
        "Azure DevOps"
      ],
      "nextName": "REALS · agences immobilières"
    },
    "en": {
      "kicker": "Case study 01 · Manutan",
      "title": "Manutan · B2B/B2C e-commerce rebuild",
      "lead": "Rebuild of the Manutan group e-commerce ecosystem for the Pichon subsidiary, in a Turborepo monorepo (Pichon and Manutan France sites, design system and shared services). Three teams, one common foundation reusable by every subsidiary.",
      "alt": "Preview of the Pichon online shop",
      "meta": [
        {
          "k": "Role",
          "v": "Next.js / React front-end developer"
        },
        {
          "k": "Period",
          "v": "March 2024 — ongoing"
        },
        {
          "k": "Setting",
          "v": "Devsling assignment · Manutan – Pichon"
        },
        {
          "k": "Teams",
          "v": "Offer, Customer, Checkout (5 to 7 developers)"
        }
      ],
      "sections": [
        {
          "title": "Offer team",
          "text": "March 2024 – Jan. 2025, 5 developers. Product pages, catalogue, accessibility and performance: filters (brands, price, categories), product cards, detail pages, stock and availability, Contentful CMS integration. Core Web Vitals (priority LCP image, streaming with Suspense, skeletons against layout shift), Google Tag Manager tracking with OneTrust consent and RGAA follow-up."
        },
        {
          "title": "Customer team",
          "text": "Jan. 2025 – Sept. 2025, 6 developers. Authentication and profile pages for B2C and B2B customers: new NextAuth flow and multi-step sign-up stepper with organisation lookup and creation by SIRET, with B2C/B2B contexts depending on the role."
        },
        {
          "title": "Checkout team",
          "text": "Oct. 2025 – today, 7 developers. Order creation, data enrichment and role-based workflows. Basket rework into reusable components with isolated business rules, checkout pages in Next.js 15 (Server Components, Server Actions), payment funnel with card (Ingenico tokenisation, 3-D Secure), PayPal and administrative mandate on commercetools, approval workflows and order grouping."
        },
        {
          "title": "Day to day",
          "text": "AI-assisted engineering (Claude, Cursor) framed by versioned team rules, daily code reviews across the project, pair programming with two apprentices and SAFe PI Planning participation."
        }
      ],
      "results": [
        {
          "v": "3",
          "l": "teams worked in: Offer, Customer, Checkout"
        },
        {
          "v": "5 to 7",
          "l": "developers per team"
        },
        {
          "v": "B2B + B2C",
          "l": "journeys for two customer types"
        }
      ],
      "stack": [
        "Next.js 14/15",
        "React 18/19",
        "TypeScript",
        "TailwindCSS",
        "Turborepo",
        "commercetools",
        "Contentful",
        "NextAuth",
        "Vitest",
        "React Testing Library",
        "Ingenico",
        "Jenkins",
        "Azure DevOps"
      ],
      "nextName": "REALS · real-estate agencies"
    }
  },
  "reals": {
    "fr": {
      "kicker": "Étude de cas 02 · REALS",
      "title": "REALS · plateforme pour agences immobilières",
      "lead": "CRM immobilier conçu et développé par EWM avec des agences de Suisse romande : biens, promotions, contacts et suivi des ventes dans une seule interface, avec une organisation des agences en arborescence et une gestion fine des droits.",
      "alt": "Aperçu d'une interface de gestion",
      "meta": [
        {
          "k": "Rôle",
          "v": "Développeur front-end React.js"
        },
        {
          "k": "Période",
          "v": "Fév. 2023 — Janv. 2024"
        },
        {
          "k": "Cadre",
          "v": "EWM"
        },
        {
          "k": "Équipe",
          "v": "5 personnes"
        }
      ],
      "sections": [
        {
          "title": "Contexte",
          "text": "REALS centralise les actifs d'agences immobilières dans une seule interface de gestion, utilisée par des profils aux responsabilités différentes."
        },
        {
          "title": "Vue en arborescence",
          "text": "J'ai créé une vue en arborescence animée avec glisser-déposer (drag & drop) pour organiser les agences et leur hiérarchie."
        },
        {
          "title": "Rôles et droits",
          "text": "Mise en place de la gestion des rôles (super admin, admin, utilisateur, agent) et des droits d'accès associés à chacun."
        }
      ],
      "results": [
        {
          "v": "4",
          "l": "rôles gérés : super admin, admin, utilisateur, agent"
        },
        {
          "v": "Drag & drop",
          "l": "vue en arborescence animée"
        },
        {
          "v": "5",
          "l": "personnes dans l’équipe"
        }
      ],
      "stack": [
        "React 18",
        "TypeScript",
        "Zustand",
        "TailwindCSS",
        "React Hook Form",
        "GitFlow",
        "Scrum",
        "Jira",
        "Bitbucket"
      ],
      "prevName": "Manutan · refonte e-commerce",
      "nextName": "REPT · sites de promotion immobilière"
    },
    "en": {
      "kicker": "Case study 02 · REALS",
      "title": "REALS · platform for real-estate agencies",
      "lead": "Real-estate CRM designed and built by EWM with agencies in French-speaking Switzerland: properties, promotions, contacts and sales follow-up in a single interface, with agencies organised as a tree and fine-grained access rights.",
      "alt": "Preview of a management interface",
      "meta": [
        {
          "k": "Role",
          "v": "React.js front-end developer"
        },
        {
          "k": "Period",
          "v": "Feb. 2023 — Jan. 2024"
        },
        {
          "k": "Setting",
          "v": "EWM"
        },
        {
          "k": "Team",
          "v": "5 people"
        }
      ],
      "sections": [
        {
          "title": "Context",
          "text": "REALS brings the assets of real-estate agencies into one management interface, used by profiles with different responsibilities."
        },
        {
          "title": "Tree view",
          "text": "I built an animated tree view with drag & drop to organise agencies and their hierarchy."
        },
        {
          "title": "Roles and rights",
          "text": "Implemented role management (super admin, admin, user, agent) and the access rights attached to each."
        }
      ],
      "results": [
        {
          "v": "4",
          "l": "roles handled: super admin, admin, user, agent"
        },
        {
          "v": "Drag & drop",
          "l": "animated tree view"
        },
        {
          "v": "5",
          "l": "people in the team"
        }
      ],
      "stack": [
        "React 18",
        "TypeScript",
        "Zustand",
        "TailwindCSS",
        "React Hook Form",
        "GitFlow",
        "Scrum",
        "Jira",
        "Bitbucket"
      ],
      "prevName": "Manutan · e-commerce rebuild",
      "nextName": "REPT · property-development sites"
    }
  },
  "rept": {
    "fr": {
      "kicker": "Étude de cas 03 · REPT",
      "title": "REPT · générateur de sites pour promotions immobilières",
      "lead": "Real Estate Promotions Templates : deux applications pour créer le site web d'une promotion immobilière et gérer ses templates prédéfinis.",
      "alt": "Aperçu d'un site de promotion immobilière",
      "meta": [
        {
          "k": "Rôle",
          "v": "Développeur front-end React.js / Next.js"
        },
        {
          "k": "Période",
          "v": "Déc. 2021 — Fév. 2023"
        },
        {
          "k": "Équipe",
          "v": "5 personnes"
        },
        {
          "k": "Site",
          "v": "square-gambetta.ch"
        }
      ],
      "sections": [
        {
          "title": "Contexte",
          "text": "Générateur de sites web pour promotions immobilières, composé de deux applications : une de création de site statique et une de gestion des templates prédéfinis."
        },
        {
          "title": "Personnalisation",
          "text": "Thèmes prédéfinis et gestion des blocs de contenu, que l'on peut afficher ou masquer selon la promotion."
        },
        {
          "title": "Temps réel et animations",
          "text": "Mises à jour en temps réel avec SWR et animations framer-motion pour un rendu fluide dans l'éditeur."
        }
      ],
      "results": [
        {
          "v": "2",
          "l": "applications : création de site et gestion des templates"
        },
        {
          "v": "Temps réel",
          "l": "mises à jour avec SWR"
        },
        {
          "v": "5",
          "l": "personnes dans l’équipe"
        }
      ],
      "stack": [
        "React",
        "Next.js",
        "TypeScript",
        "TailwindCSS",
        "React Hook Form",
        "SWR",
        "framer-motion",
        "GitFlow"
      ],
      "prevName": "REALS · agences immobilières",
      "nextName": "Seenk · services d’assurance"
    },
    "en": {
      "kicker": "Case study 03 · REPT",
      "title": "REPT · website generator for property developments",
      "lead": "Real Estate Promotions Templates: two applications to create the website of a property development and manage its predefined templates.",
      "alt": "Preview of a property-development website",
      "meta": [
        {
          "k": "Role",
          "v": "React.js / Next.js front-end developer"
        },
        {
          "k": "Period",
          "v": "Dec. 2021 — Feb. 2023"
        },
        {
          "k": "Team",
          "v": "5 people"
        },
        {
          "k": "Site",
          "v": "square-gambetta.ch"
        }
      ],
      "sections": [
        {
          "title": "Context",
          "text": "A website generator for property developments, made of two applications: one to create a static site and one to manage predefined templates."
        },
        {
          "title": "Customisation",
          "text": "Predefined themes and content-block management, which can be shown or hidden for each development."
        },
        {
          "title": "Real time and animation",
          "text": "Real-time updates with SWR and framer-motion animations for a smooth editing experience."
        }
      ],
      "results": [
        {
          "v": "2",
          "l": "applications: site creation and template management"
        },
        {
          "v": "Real time",
          "l": "updates with SWR"
        },
        {
          "v": "5",
          "l": "people in the team"
        }
      ],
      "stack": [
        "React",
        "Next.js",
        "TypeScript",
        "TailwindCSS",
        "React Hook Form",
        "SWR",
        "framer-motion",
        "GitFlow"
      ],
      "prevName": "REALS · real-estate agencies",
      "nextName": "Seenk · insurance services"
    }
  },
  "seenk": {
    "fr": {
      "kicker": "Étude de cas 04 · Seenk",
      "title": "Seenk · gestion de services d’assurance",
      "lead": "Application de gestion des services d'assurances pour un cabinet suisse : authentification, notifications, groupes familiaux et signature de documents en ligne.",
      "alt": "Aperçu de deux écrans d'application",
      "meta": [
        {
          "k": "Rôle",
          "v": "Développeur front-end React.js"
        },
        {
          "k": "Période",
          "v": "Août 2021 — Déc. 2021"
        },
        {
          "k": "Cadre",
          "v": "EWM"
        },
        {
          "k": "Client",
          "v": "Cabinet d’assurances (Suisse)"
        }
      ],
      "sections": [
        {
          "title": "Contexte",
          "text": "Un cabinet d'assurances suisse voulait une application pour gérer ses services auprès de ses clients et de leurs proches."
        },
        {
          "title": "Fonctionnalités",
          "text": "Authentification, notifications en temps réel, gestion de groupes familiaux et signature en ligne de documents."
        },
        {
          "title": "Mise en œuvre",
          "text": "Interface en React et TypeScript, état global avec Redux, formulaires avec React Hook Form et mise en forme avec TailwindCSS."
        }
      ],
      "results": [
        {
          "v": "Temps réel",
          "l": "notifications"
        },
        {
          "v": "E-signature",
          "l": "signature en ligne de documents"
        },
        {
          "v": "Familles",
          "l": "groupes familiaux gérés dans l’application"
        }
      ],
      "stack": [
        "React",
        "TypeScript",
        "Redux",
        "TailwindCSS",
        "React Hook Form"
      ],
      "prevName": "REPT · sites de promotion immobilière",
      "nextName": "Château de la Barre"
    },
    "en": {
      "kicker": "Case study 04 · Seenk",
      "title": "Seenk · insurance services management",
      "lead": "Insurance services management app for a Swiss firm: authentication, notifications, family groups and online document signing.",
      "alt": "Preview of two app screens",
      "meta": [
        {
          "k": "Role",
          "v": "React.js front-end developer"
        },
        {
          "k": "Period",
          "v": "Aug. 2021 — Dec. 2021"
        },
        {
          "k": "Setting",
          "v": "EWM"
        },
        {
          "k": "Client",
          "v": "Insurance firm (Switzerland)"
        }
      ],
      "sections": [
        {
          "title": "Context",
          "text": "A Swiss insurance firm wanted an app to manage its services for clients and their relatives."
        },
        {
          "title": "Features",
          "text": "Authentication, real-time notifications, family group management and online document signing."
        },
        {
          "title": "Implementation",
          "text": "React and TypeScript interface, global state with Redux, forms with React Hook Form and styling with TailwindCSS."
        }
      ],
      "results": [
        {
          "v": "Real time",
          "l": "notifications"
        },
        {
          "v": "E-signature",
          "l": "online document signing"
        },
        {
          "v": "Families",
          "l": "family groups handled in the app"
        }
      ],
      "stack": [
        "React",
        "TypeScript",
        "Redux",
        "TailwindCSS",
        "React Hook Form"
      ],
      "prevName": "REPT · property-development sites",
      "nextName": "Château de la Barre"
    }
  },
  "chateau-de-la-barre": {
    "fr": {
      "kicker": "Étude de cas 05 · Château de la Barre",
      "title": "Château de la Barre · site vitrine haut de gamme",
      "lead": "Site vitrine d'un château luxueux, réalisé seul en full stack, du brief à la livraison.",
      "alt": "Aperçu d'un site vitrine",
      "meta": [
        {
          "k": "Rôle",
          "v": "Développeur full stack (seul)"
        },
        {
          "k": "Période",
          "v": "Juin 2021 — Août 2021"
        },
        {
          "k": "Cadre",
          "v": "EWM"
        },
        {
          "k": "Site",
          "v": "chateaudelabarre.com"
        }
      ],
      "sections": [
        {
          "title": "Contexte",
          "text": "Un site vitrine haut de gamme pour un château luxueux, à concevoir et livrer de bout en bout."
        },
        {
          "title": "Animations",
          "text": "Animations GSAP pour donner au site un rendu soigné et à la hauteur de l'image du lieu."
        },
        {
          "title": "Contenu et langues",
          "text": "API Strapi pour le contenu dynamique et traduction multi-langues du site."
        }
      ],
      "results": [
        {
          "v": "1",
          "l": "développeur, du brief à la livraison"
        },
        {
          "v": "Multi-langues",
          "l": "site traduit"
        },
        {
          "v": "GSAP",
          "l": "animations"
        }
      ],
      "stack": [
        "Next.js",
        "Strapi",
        "TypeScript",
        "TailwindCSS",
        "GSAP"
      ],
      "prevName": "Seenk · services d’assurance"
    },
    "en": {
      "kicker": "Case study 05 · Château de la Barre",
      "title": "Château de la Barre · high-end showcase site",
      "lead": "Showcase website for a luxury château, built solo as a full-stack developer, from brief to delivery.",
      "alt": "Preview of a showcase website",
      "meta": [
        {
          "k": "Role",
          "v": "Full-stack developer (solo)"
        },
        {
          "k": "Period",
          "v": "June 2021 — Aug. 2021"
        },
        {
          "k": "Setting",
          "v": "EWM"
        },
        {
          "k": "Site",
          "v": "chateaudelabarre.com"
        }
      ],
      "sections": [
        {
          "title": "Context",
          "text": "A high-end showcase website for a luxury château, to design and deliver end to end."
        },
        {
          "title": "Animation",
          "text": "GSAP animations to give the site a polished finish worthy of the venue."
        },
        {
          "title": "Content and languages",
          "text": "Strapi API for dynamic content and a multi-language translation of the site."
        }
      ],
      "results": [
        {
          "v": "1",
          "l": "developer, from brief to delivery"
        },
        {
          "v": "Multi-language",
          "l": "translated site"
        },
        {
          "v": "GSAP",
          "l": "animations"
        }
      ],
      "stack": [
        "Next.js",
        "Strapi",
        "TypeScript",
        "TailwindCSS",
        "GSAP"
      ],
      "prevName": "Seenk · insurance services"
    }
  }
};
