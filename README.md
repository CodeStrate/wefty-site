# wefty-site

The website for [Wefty](https://github.com/CodeStrate/Wefty): the landing page, the docs and the changelog. Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build), deployed to GitHub Pages at https://codestrate.github.io/wefty-site/.

## Working on it

```sh
npm install
npm run dev      # http://localhost:4321/wefty-site/
npm run build    # the static site, in dist/
```

## Where things are

| Path | What |
| --- | --- |
| `src/pages/index.astro` | The landing page: one component per section in `src/components/landing/`, behaviour in `src/scripts/`, styles in `src/styles/landing.css` |
| `src/lib/site.ts` | The base path, repo links, and the list of agents with their colours |
| `src/content/docs/docs/` | The docs, one Markdown file per page; the sidebar order is in `astro.config.mjs` |
| `src/pages/changelog.astro` | The changelog, built from the app's GitHub release notes (`src/lib/releases.ts`) |
| `src/styles/global.css` | Starlight's theme with Wefty's accent colours |
| `src/assets/shots/` | Screenshots, optimized to WebP at build time |
| `public/img/` | Icons, the social card and the demo video (served as is) |

## The changelog

The changelog has no content of its own: each build fetches the published releases of CodeStrate/Wefty and shows their notes. To change an entry, edit that release's notes on GitHub. The site rebuilds daily, so a new release appears within a day; run the **Deploy site** workflow by hand to publish it sooner.
