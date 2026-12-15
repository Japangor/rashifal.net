import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackPageView } from "../config/analytics";

/** Sends GA4 page_view on each client-side route change. */
export function GoogleAnalytics() {
  const location = useLocation();

  useEffect(() => {
    trackPageView(location.pathname + location.search);
  }, [location.pathname, location.search]);

  return null;
}