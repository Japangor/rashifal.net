import { useState } from "react";
import { Link } from "react-router-dom";
import { GooglePlayButton } from "./GooglePlayButton";
import { useI18n } from "../i18n/context";

const STORAGE_KEY = "rashifal-app-nudge-v1";

export function MobileOpenAppBar() {
  const { locale, path } = useI18n();
  const [hidden, setHidden] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      return false;
    }
  });

  if (hidden) return null;

  const dismiss = () => {
    setHidden(true);
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="md:hidden relative z-30 border-b border-saffron/20 bg-gradient-to-r from-saffron/15 to-jyoti/10 px-3 py-2.5">
      <div className="flex items-center gap-2 max-w-5xl mx-auto">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-white truncate">
            {locale === "hi" ? "पूरा अनुभव Android ऐप में" : "Full experience in the Android app"}
          </p>
          <Link to={path("/apps/aaj-ka-rashifal")} className="text-[10px] text-stone-400 underline">
            {locale === "hi" ? "वेब पर संक्षिप्त राशिफल" : "Web = lighter rashifal"}
          </Link>
        </div>
        <GooglePlayButton compact label="Play" />
        <button
          type="button"
          onClick={dismiss}
          className="shrink-0 p-2 text-stone-500 hover:text-stone-300 touch-manipulation"
          aria-label="Dismiss"
        >
          ✕
        </button>
      </div>
    </div>
  );
}