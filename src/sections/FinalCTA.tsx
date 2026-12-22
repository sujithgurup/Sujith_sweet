import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import { businessConfig } from "../data/businessConfig";

export default function FinalCTA() {
  return (
    <section className="bg-maroon px-6 py-24 text-center text-cream">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-2xl"
      >
        <h2 className="font-display text-4xl font-semibold sm:text-5xl">
          Craving Something Delicious?
        </h2>
        <p className="mx-auto mt-4 max-w-lg font-body text-cream/85">
          Drop by Radha Sweets &amp; Bakery and enjoy our local favourites.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={businessConfig.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-saffron px-7 py-3 font-body text-sm font-semibold text-maroon-dark transition-transform hover:-translate-y-0.5 hover:bg-saffron-light"
          >
            <MapPin size={16} />
            Get Directions
          </a>
          <a
            href="#specials"
            className="group inline-flex items-center gap-2 rounded-full border border-cream/40 px-7 py-3 font-body text-sm font-semibold text-cream transition-colors hover:border-gold hover:text-gold"
          >
            Explore Specials
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
