import { motion } from "framer-motion";
import { businessConfig } from "../data/businessConfig";

export default function Legacy() {
  return (
    <section id="legacy" className="bg-surface px-5 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.3fr,1fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-gold">
            Our Story
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-cream sm:text-5xl">
            A Legacy of Taste
          </h2>
          <p className="mt-6 max-w-xl font-body leading-relaxed text-cream/80">
            With over 50 years of tradition, Radha Sweets &amp; Bakery has
            been serving generations of customers with authentic sweets,
            savouries and bakery favourites. Our journey has been built on
            traditional taste, quality and the trust of our customers.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto py-4"
        >
          <div className="relative flex h-48 w-48 animate-float items-center justify-center motion-reduce:animate-none sm:h-56 sm:w-56">
            {/* soft pulsing glow */}
            <span
              aria-hidden="true"
              className="absolute inset-2 animate-glowPulse rounded-full bg-gold/40 blur-2xl motion-reduce:animate-none"
            />
            {/* slowly rotating decorative border */}
            <span
              aria-hidden="true"
              className="absolute -inset-3 animate-spinSlow rounded-full border-2 border-dashed border-gold/60 motion-reduce:animate-none"
            />
            <div className="relative flex h-full w-full flex-col items-center justify-center rounded-full border-4 border-gold/60 bg-maroon-dark text-cream shadow-xl">
              <span className="font-display text-5xl font-semibold text-gold sm:text-6xl">
                {businessConfig.yearsOfLegacy}
              </span>
              <span className="mt-1 font-body text-xs uppercase tracking-[0.25em] text-cream/80">
                Years of Legacy
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
