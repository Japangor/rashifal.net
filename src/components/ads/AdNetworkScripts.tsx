import { useEffect } from "react";
import { ADSTERRA } from "../../config/monetization";

function loadScript(src: string, attrs: Record<string, string> = {}) {
  if (document.querySelector(`script[src="${src}"]`)) return;
  const s = document.createElement("script");
  s.src = src;
  s.setAttribute("data-cfasync", "false");
  for (const [k, v] of Object.entries(attrs)) s.setAttribute(k, v);
  document.head.appendChild(s);
}

/** Social bar (+ optional popunder) once per session. */
export function AdNetworkScripts() {
  useEffect(() => {
    if (ADSTERRA.socialBar) loadScript(ADSTERRA.socialBar);
    if (ADSTERRA.popunder) loadScript(ADSTERRA.popunder);
  }, []);
  return null;
}