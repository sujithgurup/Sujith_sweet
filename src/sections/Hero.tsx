import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { businessConfig, whatsappOrderUrl } from "../data/businessConfig";
import WhatsAppIcon from "../components/WhatsAppIcon";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-gradient-to-b from-maroon-dark via-maroon to-maroon-dark"
    >
      {/* decorative kolam-pattern texture instead of a photo background */}
      <div
        aria-hidden="true"
        className="kolam-pattern absolute inset-0 opacity-[0.15]"
      />
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(201,138,79,0.18),transparent_60%)]"
      />

      {/* subtle floating particles */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {[12, 28, 46, 64, 82].map((left, i) => (
          <span
            key={left}
            className="absolute bottom-0 h-1.5 w-1.5 rounded-full bg-gold/50 animate-floatUp"
            style={{ left: `${left}%`, animationDelay: `${i * 1.3}s` }}
          />
        ))}
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto max-w-3xl px-6 text-center"
      >
        <motion.span
          variants={fadeUp}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-maroon-dark/40 px-4 py-1.5 font-body text-xs font-medium uppercase tracking-[0.2em] text-gold"
        >
          {businessConfig.legacyBadge}
        </motion.span>

        <motion.p
          variants={fadeUp}
          className="mb-4 font-body text-xs uppercase tracking-[0.35em] text-gold"
        >
          Chidambaram, Tamil Nadu
        </motion.p>

        <motion.h1
          variants={fadeUp}
          className="text-shadow-soft font-display text-4xl font-bold uppercase leading-tight tracking-wide text-cream sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Radha Sweet Stall
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-3 font-display text-2xl italic text-gold-light sm:text-3xl"
        >
          Sweet Moments, Made Fresh.
        </motion.p>

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-5 max-w-xl font-body text-base text-cream/90 sm:text-lg"
        >
          Traditional sweets, crispy snacks and refreshing drinks loved by
          Chidambaram.
        </motion.p>

        <motion.p variants={fadeUp} className="mt-2 font-body text-sm text-cream/70">
          Visit Radha Sweets &amp; Bakery and enjoy our local favourites.
        </motion.p>

        <motion.p
          variants={fadeUp}
          className="mt-3 font-display text-lg italic text-gold-light sm:text-xl"
        >
          {businessConfig.legacyLine}
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href={whatsappOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3 font-body text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#20bd5a]"
          >
            <WhatsAppIcon size={18} />
            Order on WhatsApp
          </a>
          <a
            href="#specials"
            className="group inline-flex items-center gap-2 rounded-full bg-saffron px-7 py-3 font-body text-sm font-semibold text-maroon-dark transition-transform hover:-translate-y-0.5 hover:bg-saffron-light"
          >
            Explore Our Specials
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
          <a
            href={businessConfig.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-7 py-3 font-body text-sm font-semibold text-cream transition-colors hover:border-gold hover:text-gold"
          >
            <MapPin size={16} />
            Get Directions
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
