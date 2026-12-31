import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const ssrDir = path.resolve(import.meta.dirname, "../dist-ssr");
const pick = (dir: string) => {
  try {
    const name = readdirSync(dir).find((f) => /^entry-server.*\.js$/.test(f));
    return name ? path.join(dir, name) : undefined;
  } catch {
    return undefined;
  }
};
const entryPath = pick(ssrDir) ?? pick(path.join(ssrDir, "assets"));
if (!entryPath) {
  throw new Error(`SSR entry file not found in ${ssrDir}`);
}
const entry = (await import(entryPath)) as {
  prerenderRoutes: string[];
  routeMeta: Record<
    string,
    {
      title: string;
      description: string;
      ogType?: "website" | "profile" | "article";
      noindex?: boolean;
      priority?: string;
      changefreq?: "weekly" | "monthly";
      jsonLd?: Record<string, unknown>[];
    }
  >;
  siteUrl: string;
  buildLlmsTxt: () => string;
  render: (url: string) => Promise<string>;
};
const { prerenderRoutes, routeMeta, siteUrl, buildLlmsTxt, render } = entry;

const dist = path.resolve(import.meta.dirname, "../dist");
const rawTemplate = readFileSync(path.join(dist, "index.html"), "utf8");
const marker = '<div id="root"></div>';

if (!rawTemplate.includes(marker)) {
  throw new Error("index.html is missing the root mount point");
}

// Inline the main stylesheet into prerendered HTML to remove the
// render-blocking CSS round-trip on first paint (especially on 3G/Slow 4G).
const template = rawTemplate.replace(
  /<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g,
  (tag, href: string) => {
    const cssPath = path.join(dist, href.replace(/^\//, ""));
    try {
      const css = readFileSync(cssPath, "utf8");
      return `<style>${css}</style>`;
    } catch {
      return tag;
    }
  },
);

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const pageUrl = (route: string) =>
  `${siteUrl}${route === "/" ? "/" : `${route}/`}`;

const serializeJsonLd = (data: Record<string, unknown>) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

for (const route of prerenderRoutes) {
  const appHtml = await render(route);
  const meta = routeMeta[route] ?? routeMeta["/"];
  const url = pageUrl(route);
  const ogType = meta.ogType ?? "website";
  const jsonLdTags = (meta.jsonLd ?? [])
    .map(
      (schema) =>
        `    <script type="application/ld+json">${serializeJsonLd(schema)}</script>`,
    )
    .join("\n");

  let html = template
    .replace(/<title>.*?<\/title>/s, `<title>${esc(meta.title)}</title>`)
    .replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
      `<meta name="robots" content="${meta.noindex ? "noindex, nofollow" : "index, follow"}" />`,
    )
    .replace(
      /<meta(\s+)name="title"(\s+)content="[^"]*"/g,
      `<meta$1name="title"$2content="${esc(meta.title)}"`,
    )
    .replace(
      /<meta(\s+)name="description"(\s+)content="[^"]*"/g,
      `<meta$1name="description"$2content="${esc(meta.description)}"`,
    )
    .replace(
      /<meta(\s+)property="og:type"(\s+)content="[^"]*"/g,
      `<meta$1property="og:type"$2content="${ogType}"`,
    )
    .replace(
      /<meta(\s+)property="og:url"(\s+)content="[^"]*"/g,
      `<meta$1property="og:url"$2content="${url}"`,
    )
    .replace(
      /<meta(\s+)property="og:title"(\s+)content="[^"]*"/g,
      `<meta$1property="og:title"$2content="${esc(meta.title)}"`,
    )
    .replace(
      /<meta(\s+)property="og:description"(\s+)content="[^"]*"/g,
      `<meta$1property="og:description"$2content="${esc(meta.description)}"`,
    )
    .replace(
      /<meta(\s+)name="twitter:url"(\s+)content="[^"]*"/g,
      `<meta$1name="twitter:url"$2content="${url}"`,
    )
    .replace(
      /<meta(\s+)name="twitter:title"(\s+)content="[^"]*"/g,
      `<meta$1name="twitter:title"$2content="${esc(meta.title)}"`,
    )
    .replace(
      /<meta(\s+)name="twitter:description"(\s+)content="[^"]*"/g,
      `<meta$1name="twitter:description"$2content="${esc(meta.description)}"`,
    )
    .replace(marker, `<div id="root">${appHtml}</div>`);

  html = meta.noindex
    ? html.replace(/\s*<link rel="canonical" href="[^"]*"\s*\/>/, "")
    : html.replace(
        /<link rel="canonical" href="[^"]*"/,
        `<link rel="canonical" href="${url}"`,
      );

  if (jsonLdTags) {
    html = html.replace("</head>", `${jsonLdTags}\n  </head>`);
  }

  const target =
    route === "/"
      ? path.join(dist, "index.html")
      : route === "/404"
        ? path.join(dist, "404.html")
        : path.join(dist, route.replace(/^\//, ""), "index.html");
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, html);
  console.log(`prerendered ${route}`);
}

const lastmod = new Date().toISOString().slice(0, 10);
const sitemapEntries = prerenderRoutes
  .filter((route) => !routeMeta[route]?.noindex)
  .map((route) => {
    const meta = routeMeta[route];
    const loc = pageUrl(route);
    const changefreq = meta?.changefreq ?? "monthly";
    const priority = meta?.priority ?? "0.64";
    return [
      "  <url>",
      `    <loc>${esc(loc)}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      "  </url>",
    ].join("\n");
  })
  .join("\n");

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  sitemapEntries,
  "</urlset>",
  "",
].join("\n");
writeFileSync(path.join(dist, "sitemap.xml"), sitemap);

const robots = [
  "User-agent: *",
  "Allow: /",
  "",
  `Sitemap: ${siteUrl}/sitemap.xml`,
  `# llms.txt: ${siteUrl}/llms.txt`,
  "",
].join("\n");
writeFileSync(path.join(dist, "robots.txt"), robots);

writeFileSync(path.join(dist, "llms.txt"), buildLlmsTxt());

const expires = new Date();
expires.setUTCFullYear(expires.getUTCFullYear() + 1);
const securityTxt = [
  "Contact: mailto:rajbanshianish677@gmail.com",
  `Expires: ${expires.toISOString()}`,
  "Preferred-Languages: en",
  `Canonical: ${siteUrl}/.well-known/security.txt`,
  "",
].join("\n");
const wellKnownDir = path.join(dist, ".well-known");
mkdirSync(wellKnownDir, { recursive: true });
writeFileSync(path.join(wellKnownDir, "security.txt"), securityTxt);

console.log(
  `Done: ${prerenderRoutes.length} pages, sitemap.xml, robots.txt, llms.txt, .well-known/security.txt`,
);
