import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { reviews } from "../data/reviews";
import { businessConfig } from "../data/businessConfig";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Reviews() {
  return (
    <section id="reviews" className="bg-beige px-6 py-24">
      <div className="mx-auto max-w-5xl text-center">
        <p className="font-body text-xs uppercase tracking-[0.3em] text-maroon">
          Customer Reviews
        </p>
        <h2 className="mt-3 font-display text-4xl font-semibold text-brew sm:text-5xl">
          What Chidambaram Says
        </h2>

        <div className="mt-6 flex items-center justify-center gap-2">
          <div className="flex text-gold" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={18}
                fill={i < Math.round(businessConfig.rating) ? "currentColor" : "none"}
              />
            ))}
          </div>
          <span className="font-body text-sm text-brew/70">
            {businessConfig.rating.toFixed(1)} / 5 · {businessConfig.reviewCount} Google
            reviews
          </span>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-14 grid grid-cols-1 gap-6 text-left md:grid-cols-3"
        >
          {reviews.map((review) => (
            <motion.blockquote
              variants={item}
              key={review.id}
              className="relative flex flex-col rounded-2xl bg-white p-7 shadow-md ring-1 ring-black/5"
            >
              <Quote size={22} className="mb-4 text-gold" aria-hidden="true" />
              <p className="flex-1 font-body text-sm leading-relaxed text-brew/85">
                “{review.quote}”
              </p>
              <footer className="mt-5 font-body text-sm font-semibold text-brew">
                {review.author}
                <span className="block font-normal text-brew/60">
                  {review.role}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>

        <p className="mt-8 font-body text-xs text-brew/50">
          Reviews shown are from real customers on Google and reflect their
          individual experiences.
        </p>
      </div>
    </section>
  );
}
