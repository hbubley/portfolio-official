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

Every push to `main` deploys to production automatically; other branches get preview URLs. `vercel.json` rewrites all paths to `index.html` so client-side routes like `/projects/cointerview` load directly.
