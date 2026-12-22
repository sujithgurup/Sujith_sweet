import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, ShoppingBag } from "lucide-react";
import type { OrderItem } from "../data/orderMenu";
import { mergeMenu, useCustomItems, useOverrides } from "../data/customItems";
import OrderProductCard from "../components/order/OrderProductCard";
import CustomItemForm, { type CustomItemInput } from "../components/order/CustomItemForm";
import CartPanel from "../components/order/CartPanel";
import type { CartLine } from "../utils/orderMessage";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

// Each category block spans as many columns of the outer grid as it has
// items (capped), so small categories (Drinks, Snacks) sit side by side on
// one row instead of each taking a full-width row. Class names are listed
// in full so Tailwind can detect them.
function blockSpan(count: number): string {
  const md = count <= 2 ? (count === 1 ? "md:col-span-1" : "md:col-span-2") : "md:col-span-3";
  const lg =
    count === 1 ? "lg:col-span-1" : count === 2 ? "lg:col-span-2" : count === 3 ? "lg:col-span-3" : "lg:col-span-4";
  return `${md} ${lg}`;
}

function innerCols(count: number): string {
  const md = count === 1 ? "md:grid-cols-1" : count === 2 ? "md:grid-cols-2" : "md:grid-cols-3";
  const lg =
    count === 1 ? "lg:grid-cols-1" : count === 2 ? "lg:grid-cols-2" : count === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";
  return `grid-cols-1 min-[480px]:grid-cols-2 ${md} ${lg}`;
}

export default function OrderOnline() {
  const menu = mergeMenu(useCustomItems(), useOverrides());
  const [cart, setCart] = useState<CartLine[]>([]);
  const cartRef = useRef<HTMLDivElement>(null);

  const addToCart = (item: OrderItem, quantity: number) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((line) => line.cartId === item.id);
      if (existingIndex !== -1) {
        const existing = prev[existingIndex];
        const newQty =
          typeof existing.quantity === "number"
            ? Number((existing.quantity + quantity).toFixed(2))
            : quantity;
        const updated = [...prev];
        updated[existingIndex] = { ...existing, quantity: newQty };
        return updated;
      }
      return [
        ...prev,
        { cartId: item.id, name: item.name, unit: item.unit, quantity, price: item.price },
      ];
    });
  };

  const addCustomItem = (input: CustomItemInput) => {
    setCart((prev) => [
      ...prev,
      {
        cartId: `custom-${Date.now()}`,
        name: input.name,
        unit: input.unit,
        quantity: input.quantity,
        price: null,
        instructions: input.instructions || undefined,
      },
    ]);
  };

  const updateQuantity = (cartId: string, quantity: number) => {
    setCart((prev) => prev.map((line) => (line.cartId === cartId ? { ...line, quantity } : line)));
  };

  const removeFromCart = (cartId: string) => {
    setCart((prev) => prev.filter((line) => line.cartId !== cartId));
  };

  const itemCount = cart.length;

  return (
    <section id="order" className="bg-beige px-5 py-14 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-body text-xs uppercase tracking-[0.3em] text-maroon">
          Order Online
        </p>
        <h2 className="mt-2 font-display text-4xl font-semibold text-brew sm:text-5xl">
          Build Your Order
        </h2>
        <p className="mt-3 font-body text-sm text-brew/70">
          Pick your favourites, choose a quantity, and send your order straight to us on
          WhatsApp.
        </p>

        <div className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full border border-maroon/20 bg-white px-5 py-2 font-body text-xs font-semibold uppercase tracking-wide text-maroon">
          <ShieldCheck size={16} />
          Pure · Fresh · Tasty · Hygienic
        </div>
        <p className="mx-auto mt-2 max-w-md font-body text-xs text-brew/60">
          Every item is prepared fresh with quality ingredients, following hygienic
          preparation practices you can trust.
        </p>
      </div>

      <div className="mx-auto mt-8 max-w-6xl">
        <div className="grid grid-flow-row-dense grid-cols-1 gap-x-5 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          {menu.map((category) => (
            <div
              key={category.id}
              className={`min-w-0 ${blockSpan(category.items.length)}`}
            >
              <h3 className="mb-3 border-b border-maroon/15 pb-1.5 font-display text-2xl font-semibold text-brew">
                {category.label}
              </h3>
              <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.1 }}
                className={`grid gap-4 ${innerCols(category.items.length)}`}
              >
                {category.items.map((item) => (
                  <motion.div key={item.id} id={item.id} variants={cardVariant} className="h-full scroll-mt-28">
                    <OrderProductCard item={item} onAdd={addToCart} />
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <CustomItemForm onAdd={addCustomItem} />
        </div>

        {/* Your Order — final section, after all products */}
        <div ref={cartRef} className="mx-auto mt-10 max-w-2xl scroll-mt-24">
          <CartPanel
            cart={cart}
            onUpdateQuantity={updateQuantity}
            onRemove={removeFromCart}
            onOrderPlaced={() => setCart([])}
          />
        </div>
      </div>

      {itemCount > 0 && (
        <button
          type="button"
          onClick={() => cartRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
          className="fixed bottom-24 left-1/2 z-30 -translate-x-1/2 rounded-full bg-saffron px-5 py-2.5 font-body text-xs font-semibold text-maroon-dark shadow-lg hover:bg-saffron-dark md:bottom-8"
        >
          <span className="inline-flex items-center gap-2">
            <ShoppingBag size={14} />
            View Cart ({itemCount})
          </span>
        </button>
      )}
    </section>
  );
}
