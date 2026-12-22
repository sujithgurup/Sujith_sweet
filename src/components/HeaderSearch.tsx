import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { unitLabel } from "../data/orderMenu";
import { mergeMenu, useCustomItems, useOverrides } from "../data/customItems";

interface Props {
  open: boolean;
  onClose: () => void;
}

// Scroll to a menu card in Order Online and flash a highlight ring on it.
function goToItem(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "center" });
  const ring = ["ring-4", "ring-gold", "rounded-2xl", "transition-shadow"];
  el.classList.add(...ring);
  window.setTimeout(() => el.classList.remove(...ring), 2200);
}

export default function HeaderSearch({ open, onClose }: Props) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const menu = mergeMenu(useCustomItems(), useOverrides());

  useEffect(() => {
    if (open) inputRef.current?.focus();
    else setQuery("");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return menu
      .flatMap((cat) => cat.items.map((item) => ({ item, cat })))
      .filter(({ item, cat }) =>
        `${item.name} ${cat.label} ${item.description}`.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [menu, query]);

  const pick = (id: string) => {
    onClose();
    // wait for the panel to close so the scroll isn't disturbed
    window.setTimeout(() => goToItem(id), 120);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="overflow-hidden bg-maroon-dark"
        >
          <div className="mx-auto max-w-2xl px-5 pb-4 pt-2">
            <div className="relative">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-cream/50" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sweets, snacks, drinks…"
                aria-label="Search the menu"
                className="w-full rounded-full bg-card py-3 [&::-webkit-search-cancel-button]:hidden pl-10 pr-10 font-body text-sm text-cream placeholder:text-cream/50 focus:outline-none focus:ring-2 focus:ring-gold"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-cream/60 hover:text-cream"
              >
                <X size={16} />
              </button>
            </div>

            {query.trim() && (
              <ul className="mt-2 max-h-80 overflow-y-auto rounded-2xl bg-card p-1.5 shadow-lg">
                {results.length === 0 && (
                  <li className="px-3 py-3 font-body text-sm text-cream/60">
                    No items found for “{query.trim()}”.
                  </li>
                )}
                {results.map(({ item, cat }) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => pick(item.id)}
                      className="flex w-full items-center gap-3 rounded-xl p-2 text-left hover:bg-gold/20"
                    >
                      {item.image ? (
                        <img src={item.image} alt="" className="h-10 w-10 shrink-0 rounded-lg object-cover" />
                      ) : (
                        <div className="h-10 w-10 shrink-0 rounded-lg bg-surface" />
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-body text-sm font-semibold text-cream">{item.name}</span>
                        <span className="block font-body text-xs text-cream/60">{cat.label}</span>
                      </span>
                      <span className="shrink-0 text-right font-body text-xs font-semibold text-gold">
                        ₹{item.price}/{unitLabel[item.unit]}
                        {item.soldOut && <span className="block text-[10px] text-red-400">Sold out</span>}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
