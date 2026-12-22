import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, Trash2, CheckCircle2 } from "lucide-react";
import QuantitySelector from "./QuantitySelector";
import WhatsAppIcon from "../WhatsAppIcon";
import { buildWhatsAppUrl } from "../../data/businessConfig";
import {
  buildOrderMessage,
  cartTotal,
  lineTotal,
  formatQuantity,
  type CartLine,
  type CustomerDetails,
} from "../../utils/orderMessage";
import type { OrderUnit } from "../../data/orderMenu";

interface CartPanelProps {
  cart: CartLine[];
  onUpdateQuantity: (cartId: string, quantity: number) => void;
  onRemove: (cartId: string) => void;
  onOrderPlaced: () => void;
}

export default function CartPanel({ cart, onUpdateQuantity, onRemove, onOrderPlaced }: CartPanelProps) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [orderType, setOrderType] = useState<CustomerDetails["orderType"]>("Pickup");
  const [address, setAddress] = useState("");
  const [instructions, setInstructions] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [placed, setPlaced] = useState(false);

  const total = cartTotal(cart);
  const hasCustomItems = cart.some((line) => line.price === null);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!/^\d{10}$/.test(mobile.replace(/\D/g, ""))) {
      next.mobile = "Please enter a valid 10-digit mobile number.";
    }
    if (orderType === "Delivery" && !address.trim()) {
      next.address = "Please enter a delivery address.";
    }
    if (cart.length === 0) next.cart = "Your cart is empty — add at least one item.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handlePlaceOrder = () => {
    if (!validate()) return;

    const message = buildOrderMessage(cart, {
      name: name.trim(),
      mobile: mobile.trim(),
      orderType,
      address: address.trim(),
      instructions: instructions.trim(),
    });

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    setPlaced(true);
    onOrderPlaced();
    window.setTimeout(() => setPlaced(false), 4000);
  };

  return (
    <div className="rounded-2xl bg-maroon-dark p-6 text-cream shadow-xl sm:p-7">
      <div className="flex items-center gap-2">
        <ShoppingBag size={20} className="text-gold" />
        <h3 className="font-display text-2xl font-semibold">Your Order</h3>
      </div>

      {cart.length === 0 ? (
        <p className="mt-4 font-body text-sm text-cream/60">
          Your cart is empty. Add items from the menu to get started.
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-cream/10">
          <AnimatePresence initial={false}>
            {cart.map((line) => {
              const total = lineTotal(line);
              return (
                <motion.li
                  key={line.cartId}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden py-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-body text-sm font-semibold text-cream">
                        {line.price === null ? `Custom: ${line.name}` : line.name}
                      </p>
                      {line.price === null ? (
                        <p className="font-body text-xs text-cream/60">
                          {line.quantity} {line.unit !== "other" ? line.unit : ""} · Price to be
                          confirmed
                        </p>
                      ) : (
                        <p className="font-body text-xs text-cream/60">
                          {formatQuantity(line)}
                          {line.unit !== "other" ? ` @ ₹${line.price}/${line.unit === "kg" ? "kg" : line.unit === "piece" ? "pc" : "glass"}` : ""}
                          {" = "}
                          <span className="font-semibold text-gold">₹{total}</span>
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(line.cartId)}
                      aria-label={`Remove ${line.name}`}
                      className="shrink-0 text-cream/50 hover:text-red-400"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  {line.price !== null && typeof line.quantity === "number" && (
                    <div className="mt-2">
                      <QuantitySelector
                        unit={line.unit as OrderUnit}
                        value={line.quantity}
                        onChange={(v) => onUpdateQuantity(line.cartId, v)}
                      />
                    </div>
                  )}
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      )}

      {cart.length > 0 && (
        <div className="mt-4 flex items-center justify-between border-t border-cream/10 pt-4 font-body">
          <span className="text-sm text-cream/80">Total</span>
          <span className="text-lg font-semibold text-gold">
            ₹{total}
            {hasCustomItems && <span className="ml-1 text-xs text-cream/50">+ TBC</span>}
          </span>
        </div>
      )}

      <div className="mt-6 space-y-3 border-t border-cream/10 pt-5">
        <div>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-lg border border-cream/20 bg-maroon/40 px-3 py-2.5 font-body text-sm text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none"
          />
          {errors.name && <p className="mt-1 font-body text-xs text-red-300">{errors.name}</p>}
        </div>

        <div>
          <input
            type="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="Mobile number"
            className="w-full rounded-lg border border-cream/20 bg-maroon/40 px-3 py-2.5 font-body text-sm text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none"
          />
          {errors.mobile && <p className="mt-1 font-body text-xs text-red-300">{errors.mobile}</p>}
        </div>

        <div className="flex gap-4 font-body text-sm text-cream/90">
          {(["Pickup", "Delivery"] as const).map((type) => (
            <label key={type} className="flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="orderType"
                checked={orderType === type}
                onChange={() => setOrderType(type)}
                className="accent-gold"
              />
              {type}
            </label>
          ))}
        </div>

        {orderType === "Delivery" && (
          <div>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows={2}
              placeholder="Delivery address"
              className="w-full resize-none rounded-lg border border-cream/20 bg-maroon/40 px-3 py-2.5 font-body text-sm text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none"
            />
            {errors.address && (
              <p className="mt-1 font-body text-xs text-red-300">{errors.address}</p>
            )}
          </div>
        )}

        <div>
          <textarea
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            rows={2}
            placeholder="Additional instructions (optional)"
            className="w-full resize-none rounded-lg border border-cream/20 bg-maroon/40 px-3 py-2.5 font-body text-sm text-cream placeholder:text-cream/40 focus:border-gold focus:outline-none"
          />
        </div>

        {errors.cart && <p className="font-body text-xs text-red-300">{errors.cart}</p>}

        <motion.button
          type="button"
          onClick={handlePlaceOrder}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-body text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#20bd5a]"
        >
          <WhatsAppIcon size={18} />
          Place Order on WhatsApp
        </motion.button>

        <AnimatePresence>
          {placed && (
            <motion.p
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-center gap-2 font-body text-sm text-green-300"
            >
              <CheckCircle2 size={16} />
              Order sent! Continue on WhatsApp to confirm.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
