import { Helmet } from "react-helmet-async";
import { SignGrid } from "../components/SignGrid";
import { PanchangBar } from "../components/PanchangBar";
import { HubPeriodTabs } from "../components/HubPeriodTabs";
import { useI18n } from "../i18n/context";

type HubKind = "aaj" | "kal" | "saptahik";

export function HubPage({ kind }: { kind: HubKind }) {
  const { messages, path, canonicalBase } = useI18n();
  const m = messages.hub[kind];
  const routePath =
    kind === "aaj"
      ? "/rashifal/aaj-ka-rashifal"
      : kind === "kal"
        ? "/rashifal/kal-ka-rashifal"
        : "/rashifal/saptahik";
  const period = kind === "aaj" ? "daily" : kind === "kal" ? "tomorrow" : "weekly";

  return (
    <>
      <Helmet>
        <title>{m.title}</title>
        <meta name="description" content={m.desc} />
        <link rel="canonical" href={`${canonicalBase}${routePath}`} />
      </Helmet>
      <HubPeriodTabs />
      <h1 className="text-2xl font-bold mb-4">{m.h1}</h1>
      <PanchangBar />
      <p className="text-sm text-stone-400 my-4">{messages.hub.pickSign}</p>
      <SignGrid period={period} />
    </>
  );
}