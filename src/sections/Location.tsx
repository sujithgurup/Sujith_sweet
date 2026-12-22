import { motion } from "framer-motion";
import { Clock, Instagram, MapPin, Truck } from "lucide-react";
import { businessConfig, whatsappOrderUrl } from "../data/businessConfig";
import WhatsAppIcon from "../components/WhatsAppIcon";
import KolamDivider from "../components/KolamDivider";

export default function Location() {
  return (
    <section id="location" className="bg-page px-5 py-16 sm:px-6 sm:py-24">
      <span id="contact" className="sr-only" aria-hidden="true" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-2xl overflow-hidden rounded-2xl bg-card p-8 text-center text-cream shadow-xl sm:p-12"
      >
        <div className="kolam-pattern pointer-events-none absolute inset-0 opacity-10" />

        <div className="relative">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-gold">
            Visit The Shop
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
            {businessConfig.businessName}
          </h2>

          <KolamDivider className="mx-auto mt-6 max-w-[160px] opacity-60" />

          <div className="mx-auto mt-8 grid max-w-md gap-6 text-left font-body text-sm text-cream/90 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <WhatsAppIcon size={20} className="mt-0.5 shrink-0 text-[#25D366]" />
              <span>
                <span className="block font-semibold text-cream">
                  WhatsApp Orders
                </span>
                {businessConfig.whatsapp}
              </span>
            </div>
            <div className="flex items-start gap-3">
              <Instagram size={20} className="mt-0.5 shrink-0 text-gold" />
              <span>
                <span className="block font-semibold text-cream">
                  Instagram
                </span>
                {businessConfig.instagramHandle}
              </span>
            </div>
            <div className="flex items-start gap-3">
              <MapPin size={20} className="mt-0.5 shrink-0 text-gold" />
              <span>
                <span className="block font-semibold text-cream">Store</span>
                {businessConfig.address.line1}
                <br />
                {businessConfig.address.line2}
              </span>
            </div>
            <div className="flex items-start gap-3">
              <Clock size={20} className="mt-0.5 shrink-0 text-gold" />
              <span>
                <span className="block font-semibold text-cream">
                  Opening Hours
                </span>
                {businessConfig.openingHours}
              </span>
            </div>
            <div className="flex items-start gap-3 sm:col-span-2">
              <Truck size={20} className="mt-0.5 shrink-0 text-gold" />
              <span>{businessConfig.services.join(" · ")}</span>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsappOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3 font-body text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#20bd5a]"
            >
              <WhatsAppIcon size={16} />
              Order on WhatsApp
            </a>
            <a
              href={businessConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/60 px-7 py-3 font-body text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-maroon-dark"
            >
              <MapPin size={16} />
              Get Directions
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
