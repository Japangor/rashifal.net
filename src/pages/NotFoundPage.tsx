import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { usesHindiUi } from "../i18n/catalog";
import { useI18n } from "../i18n/context";
import { SIGNS } from "../lib/signs";

export function NotFoundPage() {
  const { path, messages, locale } = useI18n();
  const hi = usesHindiUi(locale);
  return (
    <>
      <Helmet>
        <title>{hi ? "पेज नहीं मिला | Rashifal.net" : "Page not found | Rashifal.net"}</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <h1 className="text-2xl font-bold text-white">{hi ? "यह पेज नहीं मिला" : "Page not found"}</h1>
      <p className="text-stone-300 mt-2">
        {hi ? "पता गलत हो सकता है। अपनी राशि चुनें:" : "The address may be wrong. Choose your sign:"}
      </p>
      <ul className="grid grid-cols-3 gap-2 mt-4">
        {SIGNS.map((s) => (
          <li key={s.id}>
            <Link to={path(`/rashifal/${s.id}`)} className="block rounded-xl border border-cosmos-line bg-cosmos-card p-3 text-center text-stone-200">
              {messages.signs[s.id].name}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4">
        <Link to={path("/")} className="text-saffron">
          {messages.sign.breadcrumbHome}
        </Link>
      </p>
    </>
  );
}
