// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const redirectedPaths = [
  "/writing/2026-02-22-mit-gave-the-model-a-python-interpreter",
  "/writing/2026-02-07-beyond-million-token-window",
  "/research/2026-02-07-beyond-million-token-window",
];

/** @returns {import("astro").AstroIntegration} */
function sitemapXmlPlugin() {
  return {
    name: "sitemap-xml-plugin",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const outDir = fileURLToPath(dir);
        const sitemap0 = path.join(outDir, "sitemap-0.xml");
        const sitemapTarget = path.join(outDir, "sitemap.xml");
        if (fs.existsSync(sitemap0)) {
          fs.copyFileSync(sitemap0, sitemapTarget);
          logger.info("`sitemap.xml` copied from sitemap-0.xml at dist");
        }
      },
    },
  };
}

export default defineConfig({
  site: "https://karim-bhalwani.github.io",
  trailingSlash: "always",
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !redirectedPaths.some((p) => page.includes(p)),
      serialize(item) {
        const dateMatch = item.url.match(/\/(\d{4}-\d{2}-\d{2})/);
        if (dateMatch) {
          item.lastmod = new Date(dateMatch[1]).toISOString();
        } else {
          item.lastmod = new Date().toISOString();
        }
        return item;
      },
    }),
    sitemapXmlPlugin(),
  ],
  markdown: {
    shikiConfig: {
      theme: "css-variables",
      wrap: true,
    },
  },
  redirects: {
    "/writing/2026-02-22-mit-gave-the-model-a-python-interpreter": "/research/2026-02-22-mit-gave-the-model-a-python-interpreter/",
    "/writing/2026-02-07-beyond-million-token-window": "/research/2026-06-28-beyond-million-token-window/",
    "/research/2026-02-07-beyond-million-token-window": "/research/2026-06-28-beyond-million-token-window/",
  },
});
