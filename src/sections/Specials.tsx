import { motion } from "framer-motion";
import { products } from "../data/products";
import { useCustomItems, useOverrides } from "../data/customItems";
import SectionHeader from "../components/SectionHeader";
import SteamEffect from "../components/SteamEffect";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Specials() {
  const overrides = useOverrides();
  const custom = useCustomItems()
    .filter((i) => !overrides[i.id]?.hidden)
    .map((i) => ({
    id: i.id,
    name: i.name,
    description: i.description,
    image: i.image ?? "",
    alt: i.name,
    badge: undefined as "Popular" | "Special" | undefined,
  }));
  const allProducts = [...products, ...custom];
  return (
    <section id="specials" className="bg-page px-5 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="01"
          label="Signature Specials"
          tagline="Made fresh, every day"
          title="Chidambaram"
          italic="favourites."
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: "some" }}
          className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {allProducts.map((product) => (
            <motion.article
              key={product.id}
              variants={cardVariant}
              whileHover={{ y: -6 }}
              transition={{ type: "tween", duration: 0.25, ease: "easeOut" }}
              className="group relative overflow-hidden rounded-2xl bg-card ring-1 ring-cream/10 card-premium"
            >
              <div className="relative h-44 overflow-hidden sm:h-56">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-maroon-dark to-maroon" />
                )}
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-card to-transparent" />
                {product.id === "masala-milk" && <SteamEffect />}
                {product.badge && (
                  <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 font-body text-[11px] font-semibold uppercase tracking-wide text-maroon-dark shadow">
                    {product.badge}
                  </span>
                )}
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-semibold text-cream">
                  {product.name}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-cream/70">
                  {product.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
