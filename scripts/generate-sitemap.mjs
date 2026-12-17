// Generates public/sitemap.xml from the site's public routes and data files.
// Runs automatically before `npm run build` (see "prebuild" in package.json).
// Redirect-only routes (/solutions, /engagement-models, /global-presence,
// /insights/*) are intentionally excluded.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const SITE_URL = "https://configusa.com";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");

/** Collect top-level `id: "..."` / `slug: "..."` values from a data file's main array. */
function ids(file, key) {
  const re = new RegExp(`^\\s{4}${key}:\\s*"([^"]+)"`, "gm");
  return [...read(file).matchAll(re)].map((m) => m[1]);
}

const staticPaths = [
  "/",
  "/about",
  "/services",
  "/services/staffing",
  "/services/sap",
  "/services/workday",
  "/services/enterprise-applications",
  "/services/software",
  "/services/cloud",
  "/services/ai",
  "/services/forward-deployed-engineering",
  "/services/palantir",
  "/services/assessment",
  "/services/managed-delivery",
  "/workforce-solutions",
  "/gcc",
  "/global-delivery",
  "/expertise",
  "/process",
  "/industries",
  "/case-studies",
  "/resources",
  "/careers",
  "/faq",
  "/contact",
  "/request-talent",
  "/submit-resume",
  "/privacy",
  "/terms",
];

// The slugs the Industries page links to (src/routes/industries.index.tsx).
const industries = [
  "financial",
  "healthcare",
  "government",
  "manufacturing",
  "technology",
  "retail",
];

const paths = [
  ...staticPaths,
  ...industries.map((s) => `/industries/${s}`),
  ...ids("src/data/caseStudies.ts", "id").map((s) => `/case-studies/${s}`),
  ...ids("src/data/insights.ts", "slug").map((s) => `/resources/${s}`),
  ...ids("src/data/jobs.ts", "id").map((s) => `/careers/job/${s}`),
];

const unique = [...new Set(paths)];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${unique.map((p) => `  <url><loc>${SITE_URL}${p === "/" ? "/" : p}</loc></url>`).join("\n")}
</urlset>
`;

writeFileSync(join(root, "public/sitemap.xml"), xml);
console.log(`sitemap.xml: ${unique.length} URLs`);
