import { motion } from "framer-motion";
import { galleryImages } from "../data/gallery";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, scale: 0.92 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.45 } },
};

export default function Gallery() {
  return (
    <section id="gallery" className="bg-maroon-dark px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">
            Food Gallery
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-cream sm:text-5xl">
            A Taste Worth Seeing
          </h2>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4"
        >
          {galleryImages.map((image) => (
            <motion.div
              variants={item}
              key={image.id}
              className="group overflow-hidden rounded-xl"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-110 sm:h-48"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
