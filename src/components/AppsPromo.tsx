import { Link } from "react-router-dom";
import { APP_SLUGS, appMarketing } from "../data/appMarketing";
import { useI18n } from "../i18n/context";

/** Homepage marketing strip for RashiFal / Aaj Ka Rashifal app pages. */
export function AppsPromo() {
  const { locale, path } = useI18n();
  const title = locale === "hi" ? "मुफ्त ऐप — ब्राउज़र में" : "Free apps — in your browser";
  const sub =
    locale === "hi"
      ? "Play Store की जरूरत नहीं। होम स्क्रीन पर जोड़ें।"
      : "No app store needed. Add to home screen.";

  return (
    <section className="rounded-2xl border border-jyoti/25 bg-gradient-to-r from-jyoti/10 to-transparent p-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-white">{title}</h2>
          <p className="text-xs text-stone-400 mt-1">{sub}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {APP_SLUGS.map((slug) => {
            const app = appMarketing(locale, slug);
            return (
              <Link
                key={slug}
                to={path(`/apps/${slug}`)}
                className="px-3 py-2 rounded-xl border border-cosmos-line bg-cosmos-card/80 text-sm hover:border-saffron/50 transition"
              >
                <span className="text-saffron font-medium">{app.brandName}</span>
              </Link>
            );
          })}
          <Link
            to={path("/apps")}
            className="px-3 py-2 rounded-xl text-sm text-stone-400 hover:text-white"
          >
            {locale === "hi" ? "सभी ऐप" : "All apps"} →
          </Link>
        </div>
      </div>
    </section>
  );
}