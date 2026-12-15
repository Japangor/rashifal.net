import { AdsterraSlot } from "./AdsterraSlot";

/** Top leaderboard (desktop) / mobile banner below header. */
export function AdRail() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-2">
      <div className="hidden md:block">
        <AdsterraSlot unit="728x90" />
      </div>
      {/* Mobile: skip top banner — keeps app-like shell; ads stay in page body */}
    </div>
  );
}