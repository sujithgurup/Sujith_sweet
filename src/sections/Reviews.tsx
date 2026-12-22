import { motion } from "framer-motion";
import SectionHeader from "../components/SectionHeader";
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
    <section id="reviews" className="bg-surface px-5 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="04"
          label="Customer Reviews"
          tagline="Real words from Google"
          title="What Chidambaram"
          italic="says."
        />

        <div className="mt-6 flex items-center gap-2">
          <div className="flex text-gold" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={18}
                fill={i < Math.round(businessConfig.rating) ? "currentColor" : "none"}
              />
            ))}
          </div>
          <span className="font-body text-sm text-cream/70">
            {businessConfig.rating.toFixed(1)} / 5 · {businessConfig.reviewCount} Google
            reviews
          </span>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: "some" }}
          className="mt-14 grid grid-cols-1 gap-6 text-left md:grid-cols-3"
        >
          {reviews.map((review) => (
            <motion.blockquote
              variants={item}
              key={review.id}
              className="relative flex flex-col rounded-2xl bg-card p-7 ring-1 ring-cream/10 card-premium"
            >
              <Quote size={22} className="mb-4 text-gold" aria-hidden="true" />
              <p className="flex-1 font-body text-sm leading-relaxed text-cream/85">
                “{review.quote}”
              </p>
              <footer className="mt-5 font-body text-sm font-semibold text-cream">
                {review.author}
                <span className="block font-normal text-cream/60">
                  {review.role}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>

        <p className="mt-8 font-body text-xs text-cream/50">
          Reviews shown are from real customers on Google and reflect their
          individual experiences.
        </p>
      </div>
    </section>
  );
}
