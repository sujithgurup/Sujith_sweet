import { motion } from "framer-motion";
import { products } from "../data/products";
import { useCustomItems, useOverrides } from "../data/customItems";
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
    <section id="specials" className="bg-cream px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-maroon">
            Signature Specials
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-brew sm:text-5xl">
            Chidambaram Favourites
          </h2>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {allProducts.map((product) => (
            <motion.article
              key={product.id}
              variants={cardVariant}
              whileHover={{ y: -6 }}
              transition={{ type: "tween", duration: 0.25, ease: "easeOut" }}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-black/5 transition-shadow hover:shadow-xl"
            >
              <div className="relative h-56 overflow-hidden">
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
                {product.id === "masala-milk" && <SteamEffect />}
                {product.badge && (
                  <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 font-body text-[11px] font-semibold uppercase tracking-wide text-maroon-dark shadow">
                    {product.badge}
                  </span>
                )}
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-semibold text-brew">
                  {product.name}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-brew/70">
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
