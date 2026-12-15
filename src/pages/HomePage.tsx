import type { ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { PanchangBar } from "../components/PanchangBar";
import { SignGrid } from "../components/SignGrid";
import { ToolStrip } from "../components/ToolStrip";
import { SeoFaq } from "../components/SeoFaq";
import { AdsterraSlot } from "../components/ads/AdsterraSlot";
import { useI18n } from "../i18n/context";
import { LOCALES } from "../i18n/catalog";

export function HomePage() {
  const { messages, meta, path, canonicalBase } = useI18n();
  const h = messages.home;

  const JSON_LD = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Rashifal.net",
    url: `${canonicalBase}/`,
    description: h.siteJsonLd,
    inLanguage: meta.intl,
    potentialAction: {
      "@type": "SearchAction",
      target: `https://rashifal.net${path("/rashi-kaise-jane")}?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <Helmet>
        <title>{h.title}</title>
        <meta name="description" content={h.metaDescription} />
        <link rel="canonical" href={`${canonicalBase}/`} />
        {LOCALES.filter((l) => l.code !== meta.code).map((l) => {
          const href =
            l.code === "hi"
              ? `https://rashifal.net/`
              : `https://rashifal.net/${l.code}/`;
          return <link key={l.code} rel="alternate" hrefLang={l.code} href={href} />;
        })}
        <link rel="alternate" hrefLang="x-default" href="https://rashifal.net/" />
        <script type="application/ld+json">{JSON.stringify(JSON_LD)}</script>
      </Helmet>

      <section className="space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-2xl md:text-3xl font-bold text-white">{h.h1}</h1>
          <p className="text-stone-400 text-sm max-w-xl mx-auto">{h.intro}</p>
        </div>

        <PanchangBar />

        <ToolStrip />

        <div className="flex flex-wrap justify-center gap-2 text-sm">
          <Quick href={path("/rashifal/aaj-ka-rashifal")} primary>
            {h.quickToday}
          </Quick>
          <Quick href={path("/rashifal/kal-ka-rashifal")}>{h.quickTomorrow}</Quick>
          <Quick href={path("/rashifal/saptahik")}>{h.quickWeekly}</Quick>
          <Quick href={path("/rashi-kaise-jane")}>{h.quickNameRashi}</Quick>
        </div>

        <h2 className="text-lg font-semibold text-center">{h.pickSign}</h2>
        <SignGrid />

        <section className="rounded-2xl border border-cosmos-line bg-cosmos-card/40 p-5 space-y-4">
          <h2 className="text-lg font-semibold text-center">{h.featuresTitle}</h2>
          <ul className="grid sm:grid-cols-2 gap-3 text-sm">
            {h.features.map((f) => (
              <li key={f.title} className="rounded-xl border border-cosmos-line/80 bg-cosmos/40 p-3">
                <p className="font-medium text-saffron">{f.title}</p>
                <p className="text-stone-400 text-xs mt-1 leading-relaxed">{f.desc}</p>
              </li>
            ))}
          </ul>
        </section>

        <AdsterraSlot unit="native" />
        <AdsterraSlot unit="300x250" className="mx-auto" />

        <SeoFaq />
      </section>
    </>
  );
}

function Quick({
  href,
  children,
  primary,
}: {
  href: string;
  children: ReactNode;
  primary?: boolean;
}) {
  return (
    <Link
      to={href}
      className={
        primary
          ? "px-4 py-2 rounded-full bg-saffron text-cosmos font-semibold"
          : "px-4 py-2 rounded-full border border-cosmos-line text-stone-200"
      }
    >
      {children}
    </Link>
  );
}