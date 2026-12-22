import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, ImageOff } from "lucide-react";
import QuantitySelector from "./QuantitySelector";
import { formatWeight, priceForWeight, unitLabel, unitMin, weightOptions, type OrderItem } from "../../data/orderMenu";

interface OrderProductCardProps {
  item: OrderItem;
  onAdd: (item: OrderItem, quantity: number) => void;
}

export default function OrderProductCard({ item, onAdd }: OrderProductCardProps) {
  const [qty, setQty] = useState(item.unit === "kg" ? 0.5 : unitMin[item.unit]);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAdd(item, qty);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "tween", duration: 0.2, ease: "easeOut" }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-cream/10 card-premium"
    >
      <div className="relative h-32 w-full shrink-0 overflow-hidden bg-surface sm:h-36">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-maroon-dark to-maroon text-gold/60">
            <ImageOff size={28} />
          </div>
        )}
        <span className="absolute right-2 top-2 rounded-full bg-maroon-dark/90 px-2.5 py-1 font-body text-xs font-semibold text-gold shadow">
          ₹{item.price}/{unitLabel[item.unit]}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-3.5">
        <h4 className="font-display text-lg font-semibold leading-tight text-cream">
          {item.name}
        </h4>
        <p className="mt-1 line-clamp-2 min-h-[2.25rem] flex-1 font-body text-xs leading-relaxed text-cream/65">
          {item.description}
        </p>

        <div className="mt-3 flex flex-col gap-2.5">
          {item.unit === "kg" ? (
            <div>
              <div role="group" aria-label={`Select weight for ${item.name}`} className="grid grid-cols-4 gap-1">
                {weightOptions.map((w) => (
                  <button
                    key={w}
                    type="button"
                    aria-pressed={qty === w}
                    onClick={() => setQty(w)}
                    className={`rounded-full border px-0.5 py-2.5 font-body text-xs sm:py-1.5 sm:text-[11px] font-semibold transition-colors ${
                      qty === w
                        ? "border-saffron bg-saffron text-maroon-dark"
                        : "border-cream/20 bg-card text-cream hover:bg-cream/10"
                    }`}
                  >
                    {w === 1 ? "1 kg" : `${w * 1000}g`}
                  </button>
                ))}
              </div>
              <p className="mt-1.5 text-center font-body text-xs font-semibold text-cream">
                {formatWeight(qty)} = ₹{priceForWeight(item.price, qty)}
              </p>
            </div>
          ) : (
            <div className="[&>div]:flex [&>div]:w-full [&>div]:justify-between">
              <QuantitySelector unit={item.unit} value={qty} onChange={setQty} />
            </div>
          )}
          <button
            type="button"
            onClick={handleAdd}
            disabled={item.soldOut}
            className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 font-body text-sm font-semibold transition-colors ${
              item.soldOut
                ? "cursor-not-allowed bg-gray-300 text-gray-600"
                : justAdded
                ? "bg-green-600 text-white"
                : "btn-copper text-maroon-dark"
            }`}
          >
            <ShoppingCart size={15} />
            {item.soldOut ? "Sold out" : justAdded ? "Added!" : "Add to Cart"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
