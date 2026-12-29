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

## Deployment

Push to `main`. A GitHub Action (`.github/workflows/deploy-pages.yml`) builds the site and publishes `dist/` to the `gh-pages` branch, which GitHub Pages serves.

Don't edit `gh-pages` by hand: every deployment replaces its contents.
