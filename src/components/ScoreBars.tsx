import { useEffect, useState } from "react";
import type { HoroscopeReading } from "../lib/horoscopeEngine";

type ScoreKey = keyof HoroscopeReading["scores"];

export function ScoreBars({
  scores,
  labels,
  animate = true,
}: {
  scores: HoroscopeReading["scores"];
  labels: { key: ScoreKey; label: string }[];
  animate?: boolean;
}) {
  const [mounted, setMounted] = useState(!animate);

  useEffect(() => {
    if (!animate) return;
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, [animate, scores]);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {labels.map(({ key, label }) => {
        const target = scores[key];
        const width = mounted ? target : 0;
        return (
          <div key={key}>
            <div className="flex justify-between text-[10px] text-stone-400 mb-1">
              <span>{label}</span>
              <span>{target}%</span>
            </div>
            <div className="score-bar">
              <div
                className="score-fill transition-[width] duration-700 ease-out"
                style={{ width: `${width}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}