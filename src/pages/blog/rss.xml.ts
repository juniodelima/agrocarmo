import { getCollection } from "astro:content";
import { SITE } from "../../data/site";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function GET() {
  const posts = (await getCollection("blog")).sort((a, b) => +b.data.publishedAt - +a.data.publishedAt);
  const items = posts
    .map((p) => `<item><title>${esc(p.data.title)}</title><link>${SITE.url}/blog/${p.id}/</link><guid>${SITE.url}/blog/${p.id}/</guid><pubDate>${p.data.publishedAt.toUTCString()}</pubDate><description>${esc(p.data.description)}</description></item>`)
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Blog AgroCarmo</title><link>${SITE.url}/blog/</link><description>Dicas de pet, banho e tosa e agropecuária, da AgroCarmo em Ceilândia-DF.</description><language>pt-br</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
