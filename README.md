# jackieyudesigns.github.io

Jackie Yu's personal website. Built with [Astro](https://astro.build) — static
output, no server, no database.

**A fuller, plain-English guide lives at `/docs/` once the site is running
locally** (`src/pages/docs.astro`). It covers the file organization, the
commands, and Windows-specific notes.

## Quick start

```bash
npm install
npm run dev
```

Then open <http://localhost:4321>.

Copy `.env.example` to `.env` and fill it in to enable the contact form
(`cp` on macOS, `copy` on Windows).

## Commands

| Command | Does |
| --- | --- |
| `npm install` | Install dependencies. Run once. |
| `npm run dev` | Local dev server with live reload. |
| `npm run build` | Build the static site into `dist/`. |
| `npm run preview` | Serve the built `dist/` locally. |
| `npm run check` | Type-check without building. |

## Structure

```
src/pages/       one file per page; filename becomes the URL
src/content/     project data as JSON, validated at build time
src/components/  nav, footer, project scroller
src/layouts/     shared page wrapper
src/styles/      tokens.css holds all colors, fonts, spacing
public/          served as-is at the site root
```

## Hosting

Output is static, so it runs unchanged on both hosts:

- **GitHub Pages** — needs the repo's Pages source set to **GitHub Actions**
  (Settings → Pages), since there's a build step. Currently still set to
  "deploy from a branch".
- **Netlify** — `netlify.toml` is already configured (`npm run build` → `dist`).

Do not add an SSR adapter or Netlify Functions; GitHub Pages can only serve
static files, and that compatibility is deliberate.

## Status

Scaffold only. All copy, images, and project entries are placeholders.
