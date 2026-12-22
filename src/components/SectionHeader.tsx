import type { ReactNode } from "react";

interface Props {
  index: string; // "01"
  label: string; // "The Specials"
  tagline?: string; // right-aligned small caption
  title: string; // first (upright) line
  italic?: string; // second (italic, muted) line
  tone?: "light" | "dark"; // light = on a light section, dark = on a dark section
  children?: ReactNode; // optional intro content under the headline
}

// Editorial section header: "01 / LABEL ........ tagline", a hairline rule,
// then a big serif headline with an italic second line.
export default function SectionHeader({ index, label, tagline, title, italic, tone = "light", children }: Props) {
  const dark = tone === "dark";
  return (
    <div className={dark ? "text-cream" : "text-cream"}>
      <div
        className={`flex items-center justify-between gap-4 border-b pb-4 font-mono text-[11px] uppercase tracking-[0.25em] ${
          dark ? "border-cream/15" : "border-cream/15"
        }`}
      >
        <span className={dark ? "text-gold" : "text-gold"}>
          {index} / {label}
        </span>
        {tagline && <span className="hidden text-right opacity-55 sm:inline">{tagline}</span>}
      </div>
      <h2 className="mt-10 font-display text-5xl font-medium leading-[1.05] sm:text-6xl">
        {title}
        {italic && (
          <>
            <br />
            <em className="font-normal italic opacity-60">{italic}</em>
          </>
        )}
      </h2>
      {children}
    </div>
  );
}
