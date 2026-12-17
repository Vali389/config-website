/**
 * Central SEO configuration for ConfigUSA.
 *
 * SITE_URL is the production origin used for canonical URLs, og:url, the
 * sitemap and structured data. Keep it in sync with public/robots.txt and
 * scripts/generate-sitemap.mjs.
 */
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
