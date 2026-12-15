import { Link } from "react-router-dom";
import { SIGNS } from "../lib/signs";
import { useI18n } from "../i18n/context";

type Props = {
  period?: "daily" | "tomorrow" | "weekly" | "love";
  compact?: boolean;
};

export function SignGrid({ period = "daily", compact }: Props) {
  const { messages, path } = useI18n();
  const suffix =
    period === "daily"
      ? ""
      : period === "tomorrow"
        ? "/kal"
        : period === "weekly"
          ? "/saptahik"
          : "/prem";

  return (
    <ul
      className={`grid gap-2 ${
        compact ? "grid-cols-4 sm:grid-cols-6" : "grid-cols-3 sm:grid-cols-4 md:grid-cols-6"
      }`}
    >
      {SIGNS.map((s) => (
        <li key={s.id}>
          <Link
            to={path(`/rashifal/${s.id}${suffix}`)}
            className="flex flex-col items-center rounded-xl border border-cosmos-line bg-cosmos-card/80 px-2 py-3 hover:border-saffron/50 hover:bg-saffron/5 transition-colors text-center"
          >
            <span className="text-2xl" aria-hidden>
              {s.symbol}
            </span>
            <span className="text-sm font-medium mt-1">{messages.signs[s.id].name}</span>
            {!compact && (
              <span className="text-[10px] text-stone-500 mt-0.5">{s.letters.slice(0, 3).join(", ")}…</span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}