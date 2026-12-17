/**
 * Central SEO configuration for ConfigUSA.
 *
 * SITE_URL is the production origin used for canonical URLs, og:url, the
 * sitemap and structured data. Keep it in sync with public/robots.txt and
 * scripts/generate-sitemap.mjs.
 */
import seoPages from "@/data/seo-pages.json";

export const SITE_URL = "https://configusa.com";
export const SITE_NAME = "ConfigUSA";

export const DEFAULT_TITLE = "ConfigUSA — IT Staffing, SAP & Technology Solutions";
export const DEFAULT_DESCRIPTION =
  "ConfigUSA delivers IT staffing, SAP and enterprise application services, cloud, AI and engineering talent to help US businesses accelerate critical technology initiatives.";

export const LINKEDIN_URL = "https://www.linkedin.com/company/configusain/";
export const LINKEDIN_POSTS_URL = "https://www.linkedin.com/company/configusain/posts/";

/** Normalise a pathname to its canonical form (no query/hash, no trailing slash). */
export function canonicalPath(pathname: string): string {
  let path = pathname.split(/[?#]/)[0] || "/";
  if (path.length > 1) path = path.replace(/\/+$/, "");
  return path || "/";
}

export function canonicalUrl(pathname: string): string {
  const path = canonicalPath(pathname);
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

type PageMeta = { title: string; description: string };
const PAGES = seoPages as Record<string, PageMeta>;

/**
 * Route head() for a page: title, description and matching Open Graph /
 * Twitter tags, read from src/data/seo-pages.json (the single source of
 * per-page metadata, also used at build time by scripts/prerender-pages.mjs).
 */
export function pageHead(path: string, fallback?: PageMeta) {
  const page = PAGES[path] ??
    fallback ?? { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION };
  return {
    meta: [
      { title: page.title },
      { name: "description", content: page.description },
      { property: "og:title", content: page.title },
      { property: "og:description", content: page.description },
      { name: "twitter:title", content: page.title },
      { name: "twitter:description", content: page.description },
    ],
  };
}
