import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { useI18n } from "../i18n/context";
import { ADSENSE_CLIENT } from "../config/monetization";

export function PrivacyPage() {
  const { path, canonicalBase } = useI18n();
  return (
    <>
      <Helmet>
        <title>Privacy Policy | Rashifal.net</title>
        <meta
          name="description"
          content="How Rashifal.net uses cookies, advertising partners (Google AdSense, Adsterra), and analytics."
        />
        <link rel="canonical" href={`${canonicalBase}/privacy`} />
      </Helmet>
      <article className="prose prose-invert prose-sm max-w-none text-stone-300 space-y-4">
        <h1 className="text-2xl font-bold text-white">Privacy Policy</h1>
        <p>Last updated: December 15, 2026</p>
        <p>
          Rashifal.net provides free horoscope content. We use third-party advertising to keep the site free.
        </p>
        <h2 className="text-lg font-semibold text-white">Analytics</h2>
        <p>
          We use Google Analytics 4 (measurement ID G-GG1NNMT2E0) to understand traffic and improve the site. GA may set
          cookies or use similar technologies as described in Google&apos;s privacy policy.
        </p>
        <h2 className="text-lg font-semibold text-white">Advertising</h2>
        <p>
          We use Google AdSense (publisher ID {ADSENSE_CLIENT}) and Adsterra to show ads. These partners may use
          cookies or similar technologies to serve and measure ads, in line with their policies.
        </p>
        <h2 className="text-lg font-semibold text-white">Data we collect</h2>
        <p>
          We do not require an account. Server logs may include IP address, browser type, and pages visited for
          security and performance. Horoscope inputs (name letters) are processed in your browser and are not stored
          on our servers.
        </p>
        <h2 className="text-lg font-semibold text-white">Contact</h2>
        <p>
          Questions: japangor@gmail.com
        </p>
        <p>
          <Link to={path("/")} className="text-saffron">
            ← Back to home
          </Link>
        </p>
      </article>
    </>
  );
}