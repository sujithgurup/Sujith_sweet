import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import {
  businessConfig,
  isInstagramConfigured,
  whatsappOrderUrl,
} from "../data/businessConfig";
import WhatsAppIcon from "./WhatsAppIcon";

/**
 * Persistent floating shortcuts for larger screens: Instagram above,
 * WhatsApp ordering below, stacked in one column with a fixed gap so the
 * two can never overlap. Hidden on mobile — StickyMobileCTA already
 * surfaces both actions there, in the bottom bar instead of floating.
 */
export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-40 hidden flex-col items-center gap-4 md:flex">
      {isInstagramConfigured && (
        <motion.a
          href={businessConfig.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Radha Sweets & Bakery on Instagram"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.8 }}
          whileHover={{ scale: 1.08 }}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-maroon-dark text-gold shadow-xl ring-1 ring-gold/40"
        >
          <Instagram size={24} />
        </motion.a>
      )}

      <motion.a
        href={whatsappOrderUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order on WhatsApp"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 1 }}
        whileHover={{ scale: 1.08 }}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl"
      >
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/50" />
        <WhatsAppIcon size={26} />
      </motion.a>
    </div>
  );
}
