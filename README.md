# Portfolio

React + Vite + TypeScript + Tailwind v4. Projects are hardcoded in `src/data/projects.ts`, with no database.

## Run
```bash
nvm use        # Node 24 (see .nvmrc)
npm install
npm run dev
```

## Add a project
1. Put images in `public/projects/<slug>/` (e.g. `cover.png`, `shot-1.png`).
2. Add an entry to `src/data/projects.ts`. Use `featured: true` to show it on the home page.

Site-wide info (name, bio, links) lives in `src/data/site.ts`.

## Deploy
Live at **https://haleybubley.com** (Vercel; www redirects to the bare domain).

Every push to `main` deploys to production automatically; other branches get preview URLs. `npm run build` runs `scripts/prerender.ts` after Vite, which writes an HTML file per route (each with its own title, description and share card), plus `404.html` and `sitemap.xml`. `vercel.json` turns on `cleanUrls` so `/about` serves `about.html`; unknown paths get a real 404. When you add a page, add it to `src/data/meta.ts` too.
