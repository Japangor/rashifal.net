import { Helmet } from "react-helmet-async";
import { SignGrid } from "../components/SignGrid";
import { PanchangBar } from "../components/PanchangBar";

type HubKind = "aaj" | "kal" | "saptahik";

const META: Record<
  HubKind,
  { title: string; desc: string; h1: string; period: "daily" | "tomorrow" | "weekly" }
> = {
  aaj: {
    title: "आज का राशिफल (Aaj Ka Rashifal) — सभी 12 राशि | Rashifal.net",
    desc: "आज का हिन्दी राशिफल मेष से मीन — स्वास्थ्य, धन, प्रेम, करियर और उपाय।",
    h1: "आज का राशिफल — 12 राशियाँ",
    period: "daily",
  },
  kal: {
    title: "कल का राशिफल (Kal Ka Rashifal) — कल का दिन कैसा रहेगा?",
    desc: "कल का राशिफल हिंदी में — सभी चंद्र राशियों का भविष्यफल।",
    h1: "कल का राशिफल",
    period: "tomorrow",
  },
  saptahik: {
    title: "साप्ताहिक राशिफल (Weekly Rashifal) हिंदी",
    desc: "इस सप्ताह का राशिफल — 12 राशियों के लिए साप्ताहिक भविष्यफल।",
    h1: "साप्ताहिक राशिफल",
    period: "weekly",
  },
};

export function HubPage({ kind }: { kind: HubKind }) {
  const m = META[kind];
  const path =
    kind === "aaj"
      ? "/rashifal/aaj-ka-rashifal"
      : kind === "kal"
        ? "/rashifal/kal-ka-rashifal"
        : "/rashifal/saptahik";

  return (
    <>
      <Helmet>
        <title>{m.title}</title>
        <meta name="description" content={m.desc} />
        <link rel="canonical" href={`https://rashifal.net${path}`} />
      </Helmet>
      <h1 className="text-2xl font-bold mb-4">{m.h1}</h1>
      <PanchangBar />
      <p className="text-sm text-stone-400 my-4">चंद्र राशि चुनकर पूरा फल पढ़ें।</p>
      <SignGrid period={m.period} />
    </>
  );
}