import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";
import { localeFromPathname, preloadLocale } from "./i18n/context";
import "./index.css";

// The server already sent this page's HTML. Load its language first so the first client
// render shows the same page instead of a "Loading…" flash, then take over.
preloadLocale(localeFromPathname(window.location.pathname))
  .catch(() => undefined)
  .finally(() => {
    createRoot(document.getElementById("root")!).render(
      <StrictMode>
        <HelmetProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </HelmetProvider>
      </StrictMode>
    );
  });