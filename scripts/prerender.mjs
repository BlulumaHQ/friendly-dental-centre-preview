// After `vite build`: write server-rendered HTML for every page in both languages, plus sitemap.xml.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Modules such as the Supabase client expect browser storage when imported.
const memory = new Map();
globalThis.localStorage = {
  getItem: (k) => memory.get(k) ?? null,
  setItem: (k, v) => memory.set(k, String(v)),
  removeItem: (k) => memory.delete(k),
};

const { paths, render } = await import("../dist-ssr/entry-server.js");
const SITE = "https://friendlydental.ca";
const today = new Date().toISOString().slice(0, 10);
const template = readFileSync("dist/index.html", "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Fallback for unknown URLs (see public/_redirects): the empty app shell.
writeFileSync("dist/app.html", template);

const stripped = template
  .replace(/<title>[\s\S]*?<\/title>\s*/, "")
  .replace(/<meta\s+(?:name|property)="(?:description|og:title|og:description|og:url|twitter:title|twitter:description)"[^>]*>\s*/g, "")
  .replace(/<link\s+rel="canonical"[^>]*>\s*/g, "");

const urls = [];
for (const path of paths) {
  for (const lang of ["en", "zh"]) {
    const { body, head, url } = render(path, lang);
    const tags = [
      `<title>${esc(head.title)}</title>`,
      `<meta name="description" content="${esc(head.description)}">`,
      `<link rel="canonical" href="${head.canonical}">`,
      ...head.alternates.map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}">`),
      `<meta property="og:title" content="${esc(head.title)}">`,
      `<meta property="og:description" content="${esc(head.description)}">`,
      `<meta property="og:url" content="${head.canonical}">`,
      `<meta name="twitter:title" content="${esc(head.title)}">`,
      `<meta name="twitter:description" content="${esc(head.description)}">`,
    ];
    const html = stripped
      .replace(/<html lang="[^"]*">/, () => `<html lang="${head.htmlLang}">`)
      .replace("</head>", () => `  ${tags.join("\n  ")}\n</head>`)
      .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
    const file = url.endsWith("/") ? `dist${url}index.html` : `dist${url}.html`;
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html);
    urls.push(head);
  }
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls
  .map(
    (h) => `  <url>
    <loc>${h.canonical}</loc>
    <lastmod>${today}</lastmod>
${h.alternates.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`).join("\n")}
  </url>`,
  )
  .join("\n")}
</urlset>
`;
writeFileSync("dist/sitemap.xml", sitemap);
rmSync("dist-ssr", { recursive: true, force: true });
console.log(`prerendered ${urls.length} pages for ${SITE}`);
