# Portfolio · Houssem BEN MUSTAPHA

Portfolio développeur front-end (React / Next.js), bilingue FR / EN.

- **Next.js 16** (App Router, pages statiques `/fr` et `/en`), **React 19**, **TypeScript**
- **Tailwind CSS 4**, polices auto-hébergées (`@fontsource-variable`)
- 5 études de cas (`/fr/projects/manutan`, `reals`, `rept`, `seenk`, `chateau-de-la-barre`)

## Lancer en local

```bash
npm install
npm run dev        # http://localhost:3000  (redirige vers /fr)
npm run build      # build de production
npm run typecheck
```

Node 20.9 ou plus récent.

## Où modifier le contenu

| Quoi | Fichier |
| --- | --- |
| Textes de l'interface, hero, contact (FR/EN) | `src/content/ui.ts` |
| Cartes projets et expériences | `src/content/home.ts` (liens `site.email`, `site.github`, `site.linkedin`, `site.cv`) |
| Études de cas (textes, chiffres, stack) | `src/content/case-studies.ts` |
| Liens externes et captures par projet | `src/content/case-meta.ts` |
| Scores PageSpeed de Pichon | `src/content/perf.ts` |
| Logos de la grille de compétences | `src/content/tech.ts` |
| Images et CV | `public/images`, `public/docs` |
| Couleurs et polices | `src/app/globals.css` (bloc `@theme`) |

## Mettre sur GitHub

```bash
git init -b main
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/H0uss3m/portfolio.git
git push -u origin main
```

## Déployer sur Vercel

1. Importer le dépôt sur vercel.com, aucun réglage requis (Next.js est détecté).
2. Ajouter ton domaine dans **Settings → Domains**.
3. Optionnel : variable `NEXT_PUBLIC_SITE_URL=https://ton-domaine.fr` pour le sitemap et les balises Open Graph.
