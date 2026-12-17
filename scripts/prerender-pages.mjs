// Post-build step for static hosting (Hostinger / Apache / LiteSpeed).
//
// For every page in src/data/seo-pages.json this writes a copy of
// dist/index.html with that page's title, description, Open Graph tags and
// canonical URL already in the HTML, so crawlers and link previews see the
// right metadata without running JavaScript. Pages are written to
// dist/_pages/<path>.html and served at their clean URLs by public/.htaccess.
// It also writes dist/404.html (noindex) for unknown URLs.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const SITE_URL = "https://configusa.com";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");
const pages = JSON.parse(readFileSync(join(root, "src/data/seo-pages.json"), "utf8"));
// Page path -> hero (LCP) image, by its built file name without the content hash.
// Preloading it lets the browser fetch the hero before the JavaScript runs.
// If a hero image changes, update src/data/hero-images.json; unknown names are skipped.
const heroImages = JSON.parse(readFileSync(join(root, "src/data/hero-images.json"), "utf8"));
const builtAssets = readdirSync(join(dist, "assets"));
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function heroPreload(path) {
  const name = heroImages[path];
  if (!name) return "";
  const dot = name.lastIndexOf(".");
  const re = new RegExp(`^${escRe(name.slice(0, dot))}-[A-Za-z0-9_-]{8}${escRe(name.slice(dot))}$`);
  const file = builtAssets.find((f) => re.test(f));
  if (!file) {
    console.warn(`prerender: hero image not found for ${path}: ${name} (preload skipped)`);
    return "";
  }
  return `\n    <link rel="preload" as="image" href="${esc(encodeURI(`/assets/${file}`))}" fetchpriority="high" />`;
}

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function setTag(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`prerender: tag not found in index.html: ${pattern}`);
  return html.replace(pattern, replacement);
}

function render({ title, description, url, noindex, preload = "" }) {
  let html = template;
  if (preload) html = setTag(html, /<meta name="viewport"[^>]*\/>/, (m) => m + preload);
  html = setTag(
    html,
    /<title data-static-seo>[^<]*<\/title>/,
    `<title data-static-seo>${esc(title)}</title>`,
  );
  const meta = (attr, key, value) =>
    (html = setTag(
      html,
      new RegExp(`<meta data-static-seo ${attr}="${key}" content="[^"]*" />`),
      `<meta data-static-seo ${attr}="${key}" content="${esc(value)}" />`,
    ));
  meta("name", "description", description);
  meta("property", "og:title", title);
  meta("property", "og:description", description);
  if (noindex) {
    html = setTag(html, /\s*<meta data-static-seo property="og:url" content="[^"]*" \/>/, "");
    html = setTag(
      html,
      /<link data-static-seo rel="canonical" href="[^"]*" \/>/,
      `<meta data-static-seo name="robots" content="noindex, follow" />`,
    );
  } else {
    meta("property", "og:url", url);
    html = setTag(
      html,
      /<link data-static-seo rel="canonical" href="[^"]*" \/>/,
      `<link data-static-seo rel="canonical" href="${esc(url)}" />`,
    );
  }
  return html;
}

let count = 0;
for (const [path, { title, description }] of Object.entries(pages)) {
  const url = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  const html = render({ title, description, url, preload: heroPreload(path) });
  const file =
    path === "/" ? join(dist, "index.html") : join(dist, "_pages", `${path.slice(1)}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  count++;
}

writeFileSync(
  join(dist, "404.html"),
  render({
    title: "Page Not Found | ConfigUSA",
    description: "The page you are looking for does not exist or has been moved.",
    noindex: true,
  }),
);

console.log(`prerender: ${count} pages + 404.html`);
