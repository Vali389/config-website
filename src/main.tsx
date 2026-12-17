import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { router } from "./router";
import { initAnalytics } from "./lib/analytics";
import "./styles.css";

// Remove the static SEO fallback tags from index.html; per-route tags take over.
document.head.querySelectorAll("[data-static-seo]").forEach((el) => el.remove());

// Google Analytics 4: no-op until VITE_GA_MEASUREMENT_ID is set.
initAnalytics(router);

const rootElement = document.getElementById("root");
if (rootElement && !rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <RouterProvider router={router} />
    </React.StrictMode>
  );
}

