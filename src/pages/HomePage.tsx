import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { HomeHero } from "../components/HomeHero";
import { PanchangBar } from "../components/PanchangBar";
import { SignExplorer } from "../components/SignExplorer";
import { ToolStrip } from "../components/ToolStrip";
import { AppsPromo } from "../components/AppsPromo";
import { MobileHomeGreeting } from "../components/MobileHomeGreeting";
import { SeoFaq } from "../components/SeoFaq";
import { AdsterraSlot } from "../components/ads/AdsterraSlot";
import { useI18n } from "../i18n/context";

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
    publisher: {
      "@type": "Organization",
      name: "Rashifal.net",
      url: "https://rashifal.net/",
      parentOrganization: {
        "@type": "Organization",
        name: "GJAM Technologies",
        url: "https://gjam.in/",
        founder: { "@type": "Person", name: "Japan Gor", url: "https://gjam.in/founder", sameAs: ["https://x.com/japangor", "https://github.com/japangor"] },
        sameAs: ["https://www.linkedin.com/company/gjam", "https://play.google.com/store/apps/dev?id=6356826102828277953"],
      },
    },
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
        <script type="application/ld+json">{JSON.stringify(JSON_LD)}</script>
      </Helmet>

      <section className="space-y-6 md:space-y-8">
        <div className="space-y-4 md:space-y-6 order-none">
          <MobileHomeGreeting />
          <PanchangBar />
          <div className="space-y-3">
            <h2 className="text-base sm:text-lg font-semibold text-white">{h.pickSign}</h2>
            <SignExplorer />
          </div>
        </div>

        <div className="hidden md:block space-y-8">
          <HomeHero />
          <ToolStrip />
          <AppsPromo />
        </div>

        <div className="hidden md:flex flex-wrap justify-center gap-2 text-sm">
          <Link
            to={path("/rashifal/kal-ka-rashifal")}
            className="px-4 py-2 rounded-full border border-cosmos-line text-stone-200 hover:border-saffron/50"
          >
            {h.quickTomorrow}
          </Link>
          <Link
            to={path("/rashifal/saptahik")}
            className="px-4 py-2 rounded-full border border-cosmos-line text-stone-200 hover:border-saffron/50"
          >
            {h.quickWeekly}
          </Link>
          <Link
            to={path("/rashi-kaise-jane")}
            className="px-4 py-2 rounded-full border border-cosmos-line text-stone-200 hover:border-saffron/50"
          >
            {h.quickNameRashi}
          </Link>
        </div>

        <section className="hidden md:block rounded-2xl border border-cosmos-line bg-cosmos-card/40 p-5 space-y-4">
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

        <div className="md:hidden pt-2">
          <AdsterraSlot unit="320x50" className="mx-auto" />
        </div>
        <AdsterraSlot unit="native" />
        <AdsterraSlot unit="300x250" className="mx-auto hidden sm:block" />

        <details className="md:hidden rounded-2xl border border-cosmos-line/60 bg-cosmos-card/30 px-4 py-3">
          <summary className="text-sm font-medium text-stone-300 cursor-pointer touch-manipulation">
            {h.faqTitle}
          </summary>
          <dl className="mt-3 space-y-3 text-sm">
            {h.faq.map((f) => (
              <div key={f.q}>
                <dt className="font-medium text-stone-200">{f.q}</dt>
                <dd className="text-stone-400 mt-0.5 leading-relaxed">{f.a}</dd>
              </div>
            ))}
          </dl>
        </details>
        <div className="hidden md:block">
          <SeoFaq />
        </div>
      </section>
    </>
  );
}