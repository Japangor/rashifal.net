/** GA4 web stream — Rashifal property (rashifal.net / www.rashifal.net). */
export const GA_MEASUREMENT_ID = "G-GG1NNMT2E0";

export function trackPageView(path: string) {
  if (typeof window === "undefined") return;
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  if (!gtag) return;
  gtag("event", "page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}