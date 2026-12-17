import { Link } from "react-router-dom";

type Props = {
  to: string;
  icon: string;
  title: string;
  desc: string;
  accent?: string;
  badge?: string;
};

/** VedAstro-inspired large tap-friendly tool tile. */
export function VedToolCard({ to, icon, title, desc, accent = "from-violet-500/25 to-indigo-600/15", badge }: Props) {
  return (
    <Link
      to={to}
      className={`group relative flex flex-col rounded-2xl border border-cosmos-line bg-gradient-to-br ${accent} bg-cosmos-card/80 p-5 min-h-[148px] transition-all hover:border-saffron/55 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-saffron/10`}
    >
      {badge ? (
        <span className="absolute top-3 right-3 text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full bg-saffron/20 text-saffron font-semibold">
          {badge}
        </span>
      ) : null}
      <span className="text-3xl mb-3 transition-transform group-hover:scale-110 inline-block" aria-hidden>
        {icon}
      </span>
      <h3 className="font-semibold text-white text-lg leading-snug">{title}</h3>
      <p className="text-sm text-stone-400 mt-2 leading-relaxed flex-1">{desc}</p>
      <span className="text-saffron text-sm font-medium mt-4 inline-flex items-center gap-1">
        Open
        <span className="group-hover:translate-x-0.5 transition-transform" aria-hidden>
          →
        </span>
      </span>
    </Link>
  );
}