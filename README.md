# Personal portfolio

Portfolio site for Aland Samuel Tiwa, senior fullstack developer in Jakarta. Each project is a row with the problem and what was done about it. Click a row to see the UI, a short summary and the links.

React renders the pages to static HTML at build time. The browser gets HTML and inlined CSS, no JavaScript.

## Stack

- Vite
- React (build-time only)
- TypeScript
- Tailwind CSS

## Run

```sh
npm install
npm run dev
```

The dev server listens on [http://localhost:8080](http://localhost:8080).

## Build

```sh
npm run build
npm run preview
```

`npm run build` writes the static site to `dist/`. `npm test` builds the site and checks the HTML it produced. Other checks: `npm run typecheck`, `npm run lint`.

## Content

All visible copy lives in [`src/data/site.ts`](src/data/site.ts). Project images live in `public/work/`.

## Structure

```
src/data/site.ts          site copy and project data
src/pages/                Home, NotFound
src/components/           Layout, ProjectRow
src/render.tsx            HTML for each route
src/index.css             styles, including the expanding rows
scripts/prerender.mjs     writes one HTML file per page
scripts/site.test.mjs     checks the built pages
```

## Deploy

The site is static files in `dist/`. It is currently hosted on Vercel.

## License

MIT License - feel free to use this for your own portfolio!
