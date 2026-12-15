import type { ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { PanchangBar } from "../components/PanchangBar";
import { SignGrid } from "../components/SignGrid";
import { SeoFaq } from "../components/SeoFaq";

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Rashifal.net",
  url: "https://rashifal.net/",
  description: "आज का राशिफल, कल का राशिफल, साप्ताहिक और प्रेम राशिफल — 12 चंद्र राशियों के लिए हिंदी में।",
  inLanguage: "hi-IN",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://rashifal.net/rashi-kaise-jane?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

export function HomePage() {
  return (
    <>
      <Helmet>
        <title>आज का राशिफल (Aaj Ka Rashifal) 2026 — 12 राशि हिंदी | Rashifal.net</title>
        <meta
          name="description"
          content="मुफ्त हिंदी राशिफल: आज, कल, साप्ताहिक, मासिक और प्रेम। चंद्र राशि चुनें — मेष से मीन। नाम अक्षर से राशि जानें।"
        />
        <link rel="canonical" href="https://rashifal.net/" />
        <script type="application/ld+json">{JSON.stringify(JSON_LD)}</script>
      </Helmet>

      <section className="space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-2xl md:text-3xl font-bold text-white">आज का राशिफल — चंद्र राशि अनुसार</h1>
          <p className="text-stone-400 text-sm max-w-xl mx-auto">
            भारतीय ज्योतिष में दैनिक फल चंद्र राशि (मून साइन) से पढ़ना श्रेष्ठ माना जाता है। अपनी राशि चुनें या नाम के पहले अक्षर से जानें।
          </p>
        </div>

        <PanchangBar />

        <div className="flex flex-wrap justify-center gap-2 text-sm">
          <Quick href="/rashifal/aaj-ka-rashifal" primary>
            आज का राशिफल
          </Quick>
          <Quick href="/rashifal/kal-ka-rashifal">कल का राशिफल</Quick>
          <Quick href="/rashifal/saptahik">साप्ताहिक</Quick>
          <Quick href="/rashi-kaise-jane">नाम से राशि</Quick>
        </div>

        <h2 className="text-lg font-semibold text-center">अपनी राशि चुनें</h2>
        <SignGrid />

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