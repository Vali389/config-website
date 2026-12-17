/**
 * Google Analytics 4 — disabled until a measurement ID is provided.
 *
 * To enable: set VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX in the build
 * environment (e.g. a .env.production file or the hosting/build settings)
 * and rebuild. With no valid ID, nothing is loaded and nothing is tracked.
 *
 * Tracks: page views on every route change (SPA-aware), email link clicks,
 * phone link clicks, form submissions (contact, request talent, resume,
 * job applications) and CTA links to /contact or /request-talent.
 */
import type { AnyRouter } from "@tanstack/react-router";

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};
const MEASUREMENT_ID = (env.VITE_GA_MEASUREMENT_ID ?? "").trim();
export const analyticsEnabled = /^G-[A-Z0-9]+$/.test(MEASUREMENT_ID);

function track(event: string, params: Record<string, unknown> = {}) {
  if (!analyticsEnabled || !window.gtag) return;
  window.gtag("event", event, params);
}

export function initAnalytics(router: AnyRouter) {
  if (!analyticsEnabled || typeof window === "undefined" || window.gtag) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  // Page views are sent manually on each route change below.
  window.gtag("config", MEASUREMENT_ID, { send_page_view: false });

  const sendPageView = () =>
    track("page_view", {
      page_location: window.location.href,
      page_path: window.location.pathname,
      page_title: document.title,
    });
  sendPageView();
  router.subscribe("onResolved", () => {
    // Let the route's <title> render before reading document.title.
    requestAnimationFrame(sendPageView);
  });

  document.addEventListener(
    "click",
    (e) => {
      const link = (e.target as Element | null)?.closest?.("a");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      if (href.startsWith("mailto:")) track("email_click", { link_url: href.replace(/\?.*$/, "") });
      else if (href.startsWith("tel:")) track("phone_click", { link_url: href });
      else if (/^\/(contact|request-talent)(\/|$|\?|#)/.test(href))
        track("cta_click", { link_url: href, link_text: link.textContent?.trim().slice(0, 100) });
    },
    { capture: true },
  );

  document.addEventListener(
    "submit",
    (e) => {
      const form = e.target as HTMLFormElement;
      track("generate_lead", {
        form_id: form.id || form.getAttribute("name") || undefined,
        page_path: window.location.pathname,
      });
    },
    { capture: true },
  );
}
