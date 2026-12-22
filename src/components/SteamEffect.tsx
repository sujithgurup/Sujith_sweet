export default function SteamEffect() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-end justify-center overflow-hidden"
    >
      <div className="absolute bottom-8 h-24 w-24 rounded-full bg-gold/20 blur-2xl" />
      <span className="absolute bottom-10 h-16 w-3 animate-steam rounded-full bg-cream/40 blur-[2px]" />
      <span
        className="absolute bottom-10 h-16 w-3 animate-steam rounded-full bg-cream/30 blur-[2px]"
        style={{ left: "calc(50% - 14px)", animationDelay: "1.2s" }}
      />
      <span
        className="absolute bottom-10 h-16 w-3 animate-steam rounded-full bg-cream/30 blur-[2px]"
        style={{ left: "calc(50% + 14px)", animationDelay: "2.4s" }}
      />
    </div>
  );
}
