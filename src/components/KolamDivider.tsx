interface KolamDividerProps {
  className?: string;
}

/**
 * A thin decorative divider built from a repeating dot-grid (kolam / rangoli
 * motif) with a small diamond at the centre. Used between major sections
 * instead of a plain hairline rule — it's the one recurring signature
 * element that ties the page back to Chidambaram's own visual vocabulary.
 */
export default function KolamDivider({ className = "" }: KolamDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative h-10 w-full overflow-hidden ${className}`}
    >
      <div className="kolam-pattern absolute inset-0 opacity-70" />
      <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-gold" />
    </div>
  );
}
