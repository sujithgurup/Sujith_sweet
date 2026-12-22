import { motion } from "framer-motion";
import masalaMilkImg from "../assets/images/masala-milk.webp";

const experienceItems = [
  "Evening snacks",
  "Hot masala milk",
  "Crispy samosa",
  "Onion pakoda",
  "Cooling badam milk",
  "Refreshing rose milk",
  "Sweets and bakery treats",
];

export default function ShopExperience() {
  return (
    <section className="bg-page px-5 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-gold">
            The Experience
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-cream sm:text-5xl">
            Your Evening Snack Stop in Chidambaram
          </h2>
          <ul className="mt-8 space-y-3">
            {experienceItems.map((label) => (
              <li key={label} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                <span className="font-body text-cream/80">{label}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative overflow-hidden rounded-2xl shadow-xl"
        >
          <img
            src={masalaMilkImg}
            alt="Hot masala milk, a favourite evening treat at Radha Sweets & Bakery"
            loading="lazy"
            className="h-80 w-full object-cover sm:h-[26rem]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark/50 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
