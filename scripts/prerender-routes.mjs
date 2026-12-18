import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, "..");
const distDir = path.join(root, "dist");
const ssrEntryPath = path.join(root, "dist-ssr", "entry-server.js");
const baseHtmlPath = path.join(distDir, "index.html");

const SITE_URL = "https://www.oceansam.net";
const DEFAULT_OG_IMAGE = `${SITE_URL}/og/home.jpg`;

const CANONICAL_ROUTES = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/locations/christiansburg", changefreq: "weekly", priority: "0.9" },
  { path: "/locations/blacksburg", changefreq: "weekly", priority: "0.9" },
  { path: "/locations/greensboro", changefreq: "weekly", priority: "0.9" },
  { path: "/menu", changefreq: "weekly", priority: "0.9" },
  { path: "/locations", changefreq: "monthly", priority: "0.8" },
  { path: "/guide", changefreq: "monthly", priority: "0.8" },
  { path: "/hiring", changefreq: "monthly", priority: "0.6" },
];

const baseHtml = fs.readFileSync(baseHtmlPath, "utf8");
const { renderRoute, getMenuItemIds } = await import(pathToFileURL(ssrEntryPath).href);

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function replaceTag(html, regex, replacement) {
  if (!regex.test(html)) {
    throw new Error(`Expected tag not found for regex: ${regex}`);
  }
  return html.replace(regex, () => replacement);
}

function buildRouteHtml(templateHtml, rendered) {
  const { html: appHtml, seo, structuredData } = rendered;
  const title = escapeHtml(seo.title);
  const desc = escapeHtml(seo.description);
  const canonical = escapeHtml(seo.canonical);
  const ogImage = escapeHtml(seo.ogImage || DEFAULT_OG_IMAGE);
  const robots = escapeHtml(seo.robots || "index, follow");

  let out = templateHtml;
  out = replaceTag(out, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
  out = replaceTag(
    out,
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${desc}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="robots" content="${robots}" />`
  );
  out = replaceTag(
    out,
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/,
    `<link rel="canonical" href="${canonical}" />`
  );

  const preloadRegex = /\s*<link\s+rel="preload"\s+as="image"[\s\S]*?\/>/;
  if (seo.preloadImage) {
    out = replaceTag(
      out,
      preloadRegex,
      `\n    <link rel="preload" as="image" href="${escapeHtml(seo.preloadImage)}" fetchpriority="high" />`
    );
  } else {
    out = out.replace(preloadRegex, "");
  }

  out = replaceTag(
    out,
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:title" content="${title}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${desc}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:url" content="${canonical}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:image" content="${ogImage}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:title" content="${title}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${desc}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+name="twitter:image"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:image" content="${ogImage}" />`
  );

  const ldRegex = /<script\s+id="route-structured-data"\s+type="application\/ld\+json">[\s\S]*?<\/script>/;
  if (structuredData) {
    const safeJson = JSON.stringify(structuredData).replace(/</g, "\\u003c");
    out = replaceTag(
      out,
      ldRegex,
      `<script id="route-structured-data" type="application/ld+json">${safeJson}</script>`
    );
  } else {
    out = out.replace(ldRegex, "");
  }

  out = replaceTag(
    out,
    /<div id="root">[\s\S]*?<\/div>/,
    `<div id="root">${appHtml}</div>`
  );

  return out;
}

function writeRouteFile(routePath, html) {
  if (routePath === "/") {
    fs.writeFileSync(path.join(distDir, "index.html"), html, "utf8");
    return;
  }
  const cleanRoute = routePath.replace(/^\/+|\/+$/g, "");
  const outDir = path.join(distDir, cleanRoute);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
}

let renderedCount = 0;

// 1. Prerender core canonical routes (including "/")
for (const route of CANONICAL_ROUTES) {
  const rendered = renderRoute(route.path);
  const routeHtml = buildRouteHtml(baseHtml, rendered);
  writeRouteFile(route.path, routeHtml);
  renderedCount++;
}

// 2. Prerender all menu item detail pages (/menu/:id)
const menuItemIds = getMenuItemIds();
for (const id of menuItemIds) {
  const routePath = `/menu/${id}`;
  const rendered = renderRoute(routePath);
  const routeHtml = buildRouteHtml(baseHtml, rendered);
  writeRouteFile(routePath, routeHtml);
  renderedCount++;
}

// 3. Prerender dedicated 404.html (with noindex, follow)
const notFoundRendered = renderRoute("/404");
const notFoundHtml = buildRouteHtml(baseHtml, notFoundRendered);
fs.writeFileSync(path.join(distDir, "404.html"), notFoundHtml, "utf8");

// 4. Generate sitemap.xml containing all canonical routes + all menu item detail URLs
const lastmod = new Date().toISOString().slice(0, 10);
const sitemapEntries = [
  ...CANONICAL_ROUTES.map((route) => ({
    loc: route.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${route.path}`,
    changefreq: route.changefreq,
    priority: route.priority,
  })),
  ...menuItemIds.map((id) => ({
    loc: `${SITE_URL}/menu/${id}`,
    changefreq: "monthly",
    priority: "0.7",
  })),
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries
  .map(
    (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf8");

console.log(
  `SSR-prerendered ${renderedCount} HTML pages (${CANONICAL_ROUTES.length} core + ${menuItemIds.length} menu items) + 404.html + sitemap.xml (${sitemapEntries.length} URLs).`
);
