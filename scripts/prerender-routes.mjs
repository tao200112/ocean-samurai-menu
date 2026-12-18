import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, "..");
const distDir = path.join(root, "dist");
const baseHtmlPath = path.join(distDir, "index.html");
const seoDataPath = path.join(root, "src", "lib", "routeSeoData.json");

const baseHtml = fs.readFileSync(baseHtmlPath, "utf8");
const routeSeo = JSON.parse(fs.readFileSync(seoDataPath, "utf8"));

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function replaceTag(html, regex, replacement) {
  if (!regex.test(html)) {
    throw new Error(`Expected tag not found for regex: ${regex}`);
  }
  return html.replace(regex, replacement);
}

function buildRouteHtml(html, seo) {
  const title = escapeHtml(seo.title);
  const desc = escapeHtml(seo.description);
  const canonical = escapeHtml(seo.canonical);
  const ogImage = escapeHtml(seo.ogImage);

  let out = html;
  out = replaceTag(out, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
  out = replaceTag(
    out,
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${desc}" />`
  );
  out = replaceTag(
    out,
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/,
    `<link rel="canonical" href="${canonical}" />`
  );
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
  return out;
}

let count = 0;
for (const [route, seo] of Object.entries(routeSeo)) {
  if (route === "/") continue;
  const cleanRoute = route.replace(/^\/+|\/+$/g, "");
  const outDir = path.join(distDir, cleanRoute);
  fs.mkdirSync(outDir, { recursive: true });
  const routeHtml = buildRouteHtml(baseHtml, seo);
  fs.writeFileSync(path.join(outDir, "index.html"), routeHtml, "utf8");
  count++;
}

fs.writeFileSync(path.join(distDir, "404.html"), baseHtml, "utf8");
console.log(`Prerendered ${count} static subpage HTML files (+ 404.html) in dist/.`);
