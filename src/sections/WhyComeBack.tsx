import { motion } from "framer-motion";
import {
  Leaf,
  Flame,
  Sparkles,
  CupSoda,
  Package,
  Bike,
  MapPinned,
} from "lucide-react";

const points = [
  { icon: MapPinned, text: "Local favourite in Chidambaram" },
  { icon: Flame, text: "Freshly prepared snacks" },
  { icon: Sparkles, text: "Traditional flavours" },
  { icon: Leaf, text: "Sweet and savoury options" },
  { icon: CupSoda, text: "Refreshing drinks" },
  { icon: Package, text: "Takeaway available" },
  { icon: Bike, text: "Delivery available" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function WhyComeBack() {
  return (
    <section id="about" className="bg-maroon px-5 py-16 sm:px-6 sm:py-24 text-cream">
      <div className="mx-auto max-w-5xl text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-gold">
          Why People Come Back
        </p>
        <h2 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
          A Chidambaram tradition, one visit at a time
        </h2>
        <p className="mx-auto mt-5 max-w-2xl font-body text-cream/80">
          Radha Sweets &amp; Bakery has built its name the old-fashioned way —
          fresh preparation, honest flavours, and a menu locals keep coming
          back for.
        </p>

        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: "some" }}
          className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4"
        >
          {points.map(({ icon: Icon, text }) => (
            <motion.li
              variants={item}
              key={text}
              className="flex flex-col items-center gap-3 rounded-xl border border-gold/20 bg-maroon-light/40 px-4 py-6"
            >
              <Icon size={26} className="text-gold" />
              <span className="font-body text-sm text-cream/90">{text}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
