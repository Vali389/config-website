import { useRouterState } from "@tanstack/react-router";
import { useEffect, useSyncExternalStore } from "react";
import { canonicalUrl, DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/seo";

type MetaEntry = { title?: string; name?: string; property?: string; content?: string } | undefined;

// Set while a "not found" page is on screen, so no canonical is emitted for it.
let notFoundActive = false;
const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
const getNotFound = () => notFoundActive;
function setNotFound(value: boolean) {
  notFoundActive = value;
  listeners.forEach((fn) => fn());
}

/** Call from not-found components: marks the page noindex and suppresses the canonical URL. */
export function NotFoundSeo() {
  useEffect(() => {
    setNotFound(true);
    return () => setNotFound(false);
  }, []);
  return <meta name="robots" content="noindex, follow" />;
}

/**
 * Renders the per-page tags that route `head()` definitions don't provide:
 * canonical URL, og:url, and Open Graph / Twitter title + description
 * fallbacks derived from the page's own title and description.
 * React 19 hoists these elements into <head>.
 */
export function SeoTags() {
  const serialized = useRouterState({
    select: (s) => {
      let title: string | undefined;
      let description: string | undefined;
      let noindex = false;
      const present: Record<string, true> = {};
      for (const match of s.matches) {
        for (const m of ((match as { meta?: MetaEntry[] }).meta ?? []) as MetaEntry[]) {
          if (!m) continue;
          if (m.title) title = m.title;
          if (m.name === "description" && m.content) description = m.content;
          if (m.name === "robots" && m.content?.includes("noindex")) noindex = true;
          const key = m.property ?? m.name;
          if (key) present[key] = true;
        }
      }
      return JSON.stringify({
        path: s.location.pathname,
        title,
        description,
        noindex,
        present: Object.keys(present),
      });
    },
  });

  const notFoundPage = useSyncExternalStore(subscribe, getNotFound, () => false);
  const { path, title, description, noindex, present } = JSON.parse(serialized) as {
    noindex: boolean;
    path: string;
    title?: string;
    description?: string;
    present: string[];
  };
  const has = (key: string) => present.includes(key);
  const pageTitle = title ?? DEFAULT_TITLE;
  const pageDescription = description ?? DEFAULT_DESCRIPTION;
  const url = canonicalUrl(path);
  // No canonical / og:url for pages that must not be indexed.
  const notFound = notFoundPage || noindex;

  return (
    <>
      {!notFound && <link rel="canonical" href={url} />}
      {!notFound && <meta property="og:url" content={url} />}
      {!has("og:title") && <meta property="og:title" content={pageTitle} />}
      {!has("og:description") && <meta property="og:description" content={pageDescription} />}
      {!has("twitter:title") && <meta name="twitter:title" content={pageTitle} />}
      {!has("twitter:description") && <meta name="twitter:description" content={pageDescription} />}
    </>
  );
}
