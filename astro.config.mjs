import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// `site` is used for sitemap URLs and canonical/OG tags only.
// Today the site is served from GitHub Pages at jackieyudesigns.github.io.
// When a custom domain is registered, change `site` to it AND add a
// public/CNAME file containing just the hostname (no protocol).
//
// `base` stays "/" on every host, because this is a GitHub *user* site
// (repo named <username>.github.io) rather than a project site. That is what
// lets the exact same build work on GitHub Pages, Netlify, and a custom domain.
//
// Output is static by default (no adapter). Do not add an SSR adapter —
// GitHub Pages can only serve static files.
export default defineConfig({
  site: "https://jackieyudesigns.github.io",
  base: "/",
  trailingSlash: "always",
  integrations: [sitemap()],
  build: {
    // Emits /about/index.html instead of /about.html. Required for clean URLs
    // on GitHub Pages, which has no rewrite engine.
    format: "directory",
  },
});
