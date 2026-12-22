const items = [
  "50+ Years of Tradition",
  "Pure",
  "Fresh",
  "Tasty",
  "Hygienic",
  "Chidambaram, Tamil Nadu",
  "Made Fresh Every Day",
  "Sweets · Snacks · Drinks",
];

// Slow-scrolling highlights strip (pure CSS). The list is rendered twice so
// the loop is seamless; the animation pauses for reduced-motion users via the
// global rule in index.css.
export default function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center font-mono text-[11px] uppercase tracking-[0.3em] text-cream/60">
          <span className="px-8">{t}</span>
          <span className="h-1.5 w-1.5 rotate-45 bg-saffron" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="relative overflow-hidden border-y border-cream/15 bg-surface py-5">
      <div className="flex w-max animate-marquee">
        {row(false)}
        {row(true)}
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-surface to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-surface to-transparent" />
    </div>
  );
}
