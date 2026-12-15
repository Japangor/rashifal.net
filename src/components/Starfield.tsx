/** Decorative background — CSS-only, no layout shift. */
export function Starfield() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      <div className="starfield-drift absolute -inset-[20%] opacity-40" />
      <div className="absolute top-[12%] left-[8%] h-1 w-1 rounded-full bg-white/60 animate-twinkle" />
      <div className="absolute top-[28%] right-[15%] h-1.5 w-1.5 rounded-full bg-saffron/50 animate-twinkle [animation-delay:1.2s]" />
      <div className="absolute top-[55%] left-[22%] h-1 w-1 rounded-full bg-jyoti/60 animate-twinkle [animation-delay:0.4s]" />
      <div className="absolute top-[70%] right-[28%] h-1 w-1 rounded-full bg-white/40 animate-twinkle [animation-delay:2s]" />
    </div>
  );
}