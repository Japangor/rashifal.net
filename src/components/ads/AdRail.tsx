import { AdsterraSlot } from "./AdsterraSlot";

/** Top leaderboard (desktop) / mobile banner below header. */
export function AdRail() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-2">
      <div className="hidden md:block">
        <AdsterraSlot unit="728x90" />
      </div>
      <div className="md:hidden">
        <AdsterraSlot unit="320x50" />
      </div>
    </div>
  );
}