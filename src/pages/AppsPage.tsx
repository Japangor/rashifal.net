import { Helmet } from "react-helmet-async";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  APP_SLUGS,
  appMarketing,
  appsIndexCopy,
  isAppSlug,
  type AppSlug,
} from "../data/appMarketing";
import { PLAY_AAJ_KA_RASHIFAL, PLAY_APP_TITLE, PLAY_PACKAGE_AAJ_KA_RASHIFAL } from "../config/playStore";
import { GooglePlayButton } from "../components/GooglePlayButton";
import { useI18n } from "../i18n/context";

export function AppsIndexPage() {
  const { locale, path, canonicalBase } = useI18n();
  const copy = appsIndexCopy(locale);

  const JSON_LD = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: copy.h1,
    itemListElement: APP_SLUGS.map((slug, i) => {
      const app = appMarketing(locale, slug);
      return {
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "SoftwareApplication",
          name: app.brandName,
          applicationCategory: "LifestyleApplication",
          operatingSystem: "Web",
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
          url: `https://rashifal.net${path(`/apps/${slug}`)}`,
          installUrl: PLAY_AAJ_KA_RASHIFAL,
          downloadUrl: PLAY_AAJ_KA_RASHIFAL,
        },
      };
    }),
  };

  return (
    <>
      <Helmet>
        <title>{copy.title}</title>
        <meta name="description" content={copy.metaDescription} />
        <link rel="canonical" href={`${canonicalBase}/apps`} />
        <script type="application/ld+json">{JSON.stringify(JSON_LD)}</script>
      </Helmet>

      <div className="space-y-6">
        <header className="text-center space-y-2">
          <p className="text-xs uppercase tracking-widest text-jyoti">Rashifal.net</p>
          <h1 className="text-2xl md:text-3xl font-bold text-white">{copy.h1}</h1>
          <p className="text-stone-400 text-sm max-w-lg mx-auto">{copy.intro}</p>
          <div className="pt-4 flex justify-center">
            <GooglePlayButton
              label={locale === "hi" ? "Google Play — इंस्टॉल" : "Get it on Google Play"}
            />
          </div>
        </header>

        <ul className="grid md:grid-cols-2 gap-4">
          {APP_SLUGS.map((slug) => (
            <AppCard key={slug} slug={slug} />
          ))}
        </ul>

        <p className="text-center text-xs text-stone-500">
          <Link to={path("/guide")} className="text-saffron hover:underline">
            {locale === "hi" ? "ज्योतिष गाइड" : "Astrology guides"}
          </Link>
          {" · "}
          <Link to={path("/privacy")} className="hover:text-stone-300">
            Privacy
          </Link>
        </p>
      </div>
    </>
  );
}

function AppCard({ slug }: { slug: AppSlug }) {
  const { locale, path } = useI18n();
  const copy = appsIndexCopy(locale);
  const app = appMarketing(locale, slug);
  const accent =
    slug === "rashifal"
      ? "from-violet-600/25 to-cosmos-card"
      : "from-amber-600/20 to-cosmos-card";

  return (
    <li>
      <Link
        to={path(`/apps/${slug}`)}
        className={`block h-full rounded-2xl border border-cosmos-line bg-gradient-to-br ${accent} p-5 hover:border-saffron/50 transition-all hover:-translate-y-0.5`}
      >
        <span className="text-[10px] uppercase tracking-wide text-saffron">{app.badge}</span>
        <h2 className="text-xl font-semibold text-white mt-2">{app.brandName}</h2>
        <p className="text-sm text-stone-400 mt-2 leading-relaxed">{app.tagline}</p>
        <span className="inline-block mt-4 text-sm font-medium text-saffron">{copy.cardCta} →</span>
      </Link>
    </li>
  );
}

export function AppLandingPage() {
  const { slug = "" } = useParams();
  const { locale, path, canonicalBase } = useI18n();

  if (!isAppSlug(slug)) return <Navigate to={path("/apps")} replace />;

  const app = appMarketing(locale, slug);

  const JSON_LD = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: slug === "aaj-ka-rashifal" ? PLAY_APP_TITLE : app.brandName,
    description: app.metaDescription,
    applicationCategory: "LifestyleApplication",
    operatingSystem: "Android",
    installUrl: PLAY_AAJ_KA_RASHIFAL,
    downloadUrl: PLAY_AAJ_KA_RASHIFAL,
    softwareVersion: "Play Store",
    identifier: PLAY_PACKAGE_AAJ_KA_RASHIFAL,
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    url: PLAY_AAJ_KA_RASHIFAL,
    sameAs: [PLAY_AAJ_KA_RASHIFAL, `https://rashifal.net${path(app.primaryPath)}`],
    publisher: { "@type": "Organization", name: "GJAM TECHNOLOGIES" },
  };

  return (
    <>
      <Helmet>
        <title>{app.title}</title>
        <meta name="description" content={app.metaDescription} />
        <link rel="canonical" href={`${canonicalBase}/apps/${slug}`} />
        <link rel="alternate" href={`android-app://${PLAY_PACKAGE_AAJ_KA_RASHIFAL}/https/rashifal.net/`} />
        <script type="application/ld+json">{JSON.stringify(JSON_LD)}</script>
      </Helmet>

      <article className="space-y-8">
        <nav className="text-xs text-stone-500">
          <Link to={path("/")}>Home</Link> / <Link to={path("/apps")}>Apps</Link> / {app.brandName}
        </nav>

        <header className="relative overflow-hidden rounded-3xl border border-cosmos-line bg-cosmos-card/80 px-6 py-8 md:px-10">
          <p className="text-xs uppercase tracking-widest text-saffron">{app.badge}</p>
          <h1 className="text-2xl md:text-4xl font-bold text-white mt-2">{app.h1}</h1>
          <p className="text-stone-300 mt-3 max-w-2xl leading-relaxed">{app.tagline}</p>
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <GooglePlayButton
              label={locale === "hi" ? "Google Play पर डाउनलोड" : "Download on Google Play"}
            />
            <Link
              to={path(app.primaryPath)}
              className={`px-5 py-2.5 rounded-full font-semibold shadow-lg ${
                app.playStorePrimary
                  ? "border border-cosmos-line text-stone-100 hover:border-saffron/40"
                  : "bg-saffron text-cosmos shadow-saffron/20"
              }`}
            >
              {app.primaryCta}
            </Link>
            <Link
              to={path(app.secondaryPath)}
              className="px-5 py-2.5 rounded-full border border-cosmos-line text-stone-200 hover:border-saffron/40"
            >
              {app.secondaryCta}
            </Link>
            <Link to={path("/apps")} className="px-4 py-2.5 text-sm text-stone-400 hover:text-white">
              ← Apps
            </Link>
          </div>
          <PhoneMock slug={slug} locale={locale} />
        </header>

        <section>
          <h2 className="text-lg font-semibold text-white mb-4">
            {locale === "hi" ? "मुख्य सुविधाएँ" : "Key features"}
          </h2>
          <ul className="grid sm:grid-cols-2 gap-3">
            {app.features.map((f) => (
              <li key={f.title} className="rounded-xl border border-cosmos-line bg-cosmos/50 p-4">
                <p className="font-medium text-saffron">{f.title}</p>
                <p className="text-xs text-stone-400 mt-1 leading-relaxed">{f.desc}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid md:grid-cols-3 gap-3">
          {app.steps.map((s, i) => (
            <div
              key={s.title}
              className="rounded-xl border border-cosmos-line/80 bg-cosmos-card/40 p-4"
            >
              <span className="text-jyoti font-bold text-lg">{i + 1}</span>
              <p className="font-semibold text-stone-100 mt-1">{s.title}</p>
              <p className="text-xs text-stone-400 mt-1">{s.desc}</p>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-jyoti/30 bg-jyoti/5 p-5">
          <h2 className="font-semibold text-white">{app.installTitle}</h2>
          <ol className="mt-3 space-y-2 text-sm text-stone-300 list-decimal list-inside">
            {app.installSteps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-white mb-3">FAQ</h2>
          <dl className="space-y-3">
            {app.faq.map((item) => (
              <div key={item.q} className="rounded-xl border border-cosmos-line/70 p-4">
                <dt className="font-medium text-stone-100">{item.q}</dt>
                <dd className="text-sm text-stone-400 mt-1">{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="text-center">
          <Link
            to={path(app.primaryPath)}
            className="inline-block px-6 py-3 rounded-full bg-saffron text-cosmos font-semibold"
          >
            {app.primaryCta}
          </Link>
        </div>
      </article>
    </>
  );
}

function PhoneMock({ slug, locale }: { slug: AppSlug; locale: string }) {
  const label =
    slug === "rashifal"
      ? locale === "hi"
        ? "♈ मेष · स्कोर 78%"
        : "♈ Mesh · score 78%"
      : locale === "hi"
        ? "☉ आज का हब"
        : "☉ Today’s hub";
  return (
    <div
      className="hidden lg:block absolute right-6 top-6 w-36 h-64 rounded-[1.75rem] border-4 border-stone-700/80 bg-cosmos shadow-2xl shadow-black/40"
      aria-hidden
    >
      <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-stone-600" />
      <div className="p-3 space-y-2 text-[9px] text-stone-400">
        <p className="text-saffron font-semibold text-[10px]">Rashifal.net</p>
        <p className="text-stone-200">{label}</p>
        <div className="h-1.5 rounded-full bg-cosmos-line overflow-hidden">
          <div className="h-full w-3/4 bg-saffron rounded-full" />
        </div>
        <div className="grid grid-cols-3 gap-1">
          {["♈", "♉", "♊", "♋", "♌", "♍"].map((s) => (
            <div key={s} className="rounded bg-cosmos-line/50 text-center py-1 text-xs">
              {s}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}