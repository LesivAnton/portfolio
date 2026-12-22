# Anton Lesiv, game designer

Personal portfolio site: about, experience, skills, match-3 gameplay elements and clickable LiveOps event prototypes (Lava Quest, Thor's Challenge, Disco Party).

Built with [Astro](https://astro.build) as a fully static site and hosted on Cloudflare Workers (static assets, free plan).

## Structure

- `src/pages/index.astro` — the portfolio page.
- `public/` — files served as is: photo, CV, element art (`img/`) and the event prototypes (`protos/`).
- `wrangler.jsonc` — Cloudflare config: serves the built `dist/` folder.

## Commands

Requires Node 22.12 or newer.

```
npm install
npm run dev       # local dev server at http://localhost:4321
npm run build     # static build into dist/
npm run preview   # preview the build
npm run deploy    # build and deploy with wrangler (needs `npx wrangler login` once)
```

## Deploy from GitHub (Cloudflare dashboard)

Workers & Pages → Create application → Import a repository → pick this repo.
Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
Every push to `main` then deploys automatically.
