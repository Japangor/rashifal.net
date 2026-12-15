import { useEffect, useRef } from "react";
import { ADSTERRA, type AdsterraUnitKey } from "../../config/monetization";

type Props = {
  unit: AdsterraUnitKey;
  className?: string;
  label?: string;
};

export function AdsterraSlot({ unit, className = "", label = "Advertisement" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.dataset.atsLoaded === "1") return;
    el.dataset.atsLoaded = "1";

    if (unit === "native") {
      const n = ADSTERRA.units.native;
      if (!el.querySelector(`#${n.containerId}`)) {
        const box = document.createElement("div");
        box.id = n.containerId;
        el.appendChild(box);
      }
      const s = document.createElement("script");
      s.async = true;
      s.setAttribute("fetchpriority", "high");
      s.setAttribute("data-cfasync", "false");
      s.src = `${ADSTERRA.nativeHost}${n.key}`;
      el.appendChild(s);
      return;
    }

    const u = ADSTERRA.units[unit];
    if (!u || !("key" in u)) return;

    const s1 = document.createElement("script");
    s1.text = `atOptions = { 'key': '${u.key}', 'format': 'iframe', 'height': ${u.h}, 'width': ${u.w}, 'params': {} };`;
    const s2 = document.createElement("script");
    s2.setAttribute("data-cfasync", "false");
    s2.src = `${ADSTERRA.iframeHost}${u.key}`;
    el.appendChild(s1);
    el.appendChild(s2);
  }, [unit]);

  if (unit === "native") {
    return (
      <aside className={`adsterra-slot my-4 ${className}`} aria-label={label}>
        <div ref={ref} className="flex justify-center min-h-[80px]" />
      </aside>
    );
  }

  const u = ADSTERRA.units[unit];
  if (!u || !("w" in u)) return null;

  return (
    <aside
      className={`adsterra-slot my-4 flex justify-center overflow-hidden ${className}`}
      aria-label={label}
      style={{ minHeight: u.h }}
    >
      <div ref={ref} style={{ width: u.w, height: u.h, maxWidth: "100%" }} />
    </aside>
  );
}