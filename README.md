# Chaitanya Gunupudi — Personal Website

Source for **[chaitanyagunupudi.github.io](https://chaitanyagunupudi.github.io)**, the personal website of Chaitanya Gunupudi, Senior Cloud Platform Engineer and AI research practitioner.

The site covers experience, publications, patents, conference papers, books, open-source work, speaking, certifications, memberships, news and a blog.

## Tech stack

- [React 18](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vitejs.dev) for development and builds
- [Tailwind CSS](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com) components
- [React Router](https://reactrouter.com) for client-side routing
- Hosted on [GitHub Pages](https://pages.github.com), deployed with GitHub Actions

## Getting started

Requires Node.js 20 or later.

```sh
npm install
npm run dev        # http://localhost:8080 with live reload
```

## Preview the production build

```sh
npm run build
node scripts/gh-pages-routes.mjs
python3 -m http.server 4173 -d dist   # http://localhost:4173
```

## Project structure

```
src/
  components/   Page sections (Hero, Experience, Publications, Patents, ...)
  data/blog.ts  Blog posts
  pages/        Routes: home, blog, blog post, calendar, outreach
public/         Static assets, sitemap.xml, robots.txt
scripts/        Build helpers
```

### Adding a blog post

Add an entry to `src/data/blog.ts`, put any images in `public/blog/`, and add the post's URL to `public/sitemap.xml`.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.

`scripts/gh-pages-routes.mjs` writes a copy of `index.html` for each route (and a `404.html` fallback), so deep links such as `/blog/<slug>` load directly.

## License

© Chaitanya Gunupudi. All rights reserved.
