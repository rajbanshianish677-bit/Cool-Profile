import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const entryPath = path.resolve(
  import.meta.dirname,
  "../dist-ssr/entry-server.js",
);
const entry = (await import(entryPath)) as {
  prerenderRoutes: string[];
  routeMeta: Record<
    string,
    { title: string; description: string; noindex?: boolean }
  >;
  siteUrl: string;
  render: (url: string) => Promise<string>;
};
const { prerenderRoutes, routeMeta, siteUrl, render } = entry;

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

for (const route of prerenderRoutes) {
  const appHtml = await render(route);
  const meta = routeMeta[route] ?? routeMeta["/"];
  const url = `${siteUrl}${route === "/" ? "/" : route}`;
  const html = template
    .replace(/<title>.*?<\/title>/s, `<title>${esc(meta.title)}</title>`)
    .replace(
      "</head>",
      meta.noindex
        ? '    <meta name="robots" content="noindex" />\n  </head>'
        : "</head>",
    )
    .replace(
      /<link rel="canonical" href="[^"]*"/,
      `<link rel="canonical" href="${url}"`,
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
console.log(`Done: ${prerenderRoutes.length} pages`);
