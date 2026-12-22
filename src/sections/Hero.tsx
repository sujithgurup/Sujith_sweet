import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { businessConfig, whatsappOrderUrl } from "../data/businessConfig";
import WhatsAppIcon from "../components/WhatsAppIcon";
import heroImg from "../assets/images/onion-pakoda.webp";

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
      {/* the shop's own photography, dimmed and faded into the page */}
      <motion.img
        aria-hidden="true"
        src={heroImg}
        alt=""
        initial={{ opacity: 0, scale: 1.12 }}
        animate={{ opacity: 0.32, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-page/80 via-page/55 to-page" />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#141414_100%)]" />
      {/* decorative kolam-pattern texture */}
      <div
        aria-hidden="true"
        className="kolam-pattern absolute inset-0 opacity-[0.15]"
      />
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(184,115,65,0.14),transparent_60%)]"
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
          className="mb-5 inline-flex items-center gap-2 border border-gold/40 bg-maroon-dark/40 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-gold"
        >
          {businessConfig.legacyBadge}
        </motion.span>

        <motion.p
          variants={fadeUp}
          className="mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-gold"
        >
          Chidambaram, Tamil Nadu
        </motion.p>

        <motion.h1
          variants={fadeUp}
          className="text-copper-gradient font-hero text-4xl font-bold uppercase leading-[1.1] tracking-[0.04em] sm:text-6xl md:text-7xl"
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
            className="inline-flex items-center gap-2 whitespace-nowrap bg-[#25D366] px-7 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#20bd5a]"
          >
            <WhatsAppIcon size={18} />
            Order on WhatsApp
          </a>
          <a
            href="#specials"
            className="group inline-flex items-center gap-2 whitespace-nowrap border border-saffron px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-saffron transition-colors hover:bg-saffron hover:text-maroon-dark"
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
            className="inline-flex items-center gap-2 whitespace-nowrap border border-cream/30 px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-cream transition-colors hover:border-gold hover:text-gold"
          >
            <MapPin size={16} />
            Get Directions
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
