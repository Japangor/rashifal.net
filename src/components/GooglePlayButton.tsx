import { PLAY_AAJ_KA_RASHIFAL } from "../config/playStore";

type Props = {
  label?: string;
  className?: string;
  compact?: boolean;
};

export function GooglePlayButton({ label, className = "", compact }: Props) {
  const text = label ?? "Google Play";
  return (
    <a
      href={PLAY_AAJ_KA_RASHIFAL}
      target="_blank"
      rel="noopener noreferrer"
      className={
        compact
          ? `inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-cosmos text-sm font-semibold hover:bg-stone-100 transition ${className}`
          : `inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-white text-cosmos font-semibold shadow-lg hover:bg-stone-100 transition ${className}`
      }
    >
      <PlayIcon />
      <span>
        {text}
        {!compact && <span className="block text-[10px] font-normal text-stone-600">Android app</span>}
      </span>
    </a>
  );
}

function PlayIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden className="shrink-0">
      <path
        fill="currentColor"
        d="M3.6 2.4A1.8 1.8 0 0 0 2 4.15v15.7c0 .9.75 1.55 1.6 1.55.35 0 .7-.1 1-.3l13.2-7.85a1.85 1.85 0 0 0 0-3.2L4.6 2.7a2 2 0 0 0-1-.3zm1.5 16.5V5.1l11.25 6.9L5.1 18.9z"
      />
    </svg>
  );
}