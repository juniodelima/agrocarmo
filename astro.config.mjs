// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// CONFIRMAR: domínio definitivo (o mesmo de src/data/site.ts)
export default defineConfig({
  site: "https://www.agrocarmo.com.br",
  trailingSlash: "always",
  build: { format: "directory", inlineStylesheets: "auto" },
  compressHTML: true,
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/404"),
      changefreq: "weekly",
      lastmod: new Date(),
      serialize(item) {
        if (item.url.endsWith(".com.br/")) item.priority = 1.0;
        else if (/\/(banho-e-tosa|taxi-dog|pet-shop|agropecuaria)\/$/.test(item.url)) item.priority = 0.9;
        else if (item.url.includes("/blog/")) item.priority = 0.7;
        else item.priority = 0.6;
        return item;
      },
    }),
  ],
});
