# Yasmin Greenholts – portfolio

Source of [yasmin.greenholts.com](https://yasmin.greenholts.com): projects, case studies, an About page, and a bit about books and bees.

Built with React, TypeScript, TanStack Start (prerendered to static files) and Tailwind CSS.

## Run it locally

Requires Node.js 22.

```sh
npm install
npm run dev      # local development server
npm run build    # static site in dist/
npm run lint     # code style
```

## Where things live

- `src/content/` – all the text, in English and Hebrew side by side, plus page titles and link previews (`meta.ts`)
- `src/pages/` – one component per page, shared by both languages
- `src/routes/` – the addresses: `about.tsx` is `/about`, `he.about.tsx` is `/he/about`
- `src/styles.css` – colors for the light and dark themes
- `public/og/` – link preview images (1200x630)

To add a page, create its component, its two routes and its entry in `meta.ts`, and link to it from the site.

## Deployment

Push to `main`. A GitHub Action (`.github/workflows/deploy-pages.yml`) builds the site and publishes `dist/` to the `gh-pages` branch, which GitHub Pages serves.

Don't edit `gh-pages` by hand: every deployment replaces its contents.
