import { useState, type FormEvent } from "react";
import { PackagePlus } from "lucide-react";

export interface CustomItemInput {
  name: string;
  quantity: string;
  unit: "kg" | "piece" | "glass" | "other";
  instructions: string;
}

interface CustomItemFormProps {
  onAdd: (input: CustomItemInput) => void;
}

const unitOptions: CustomItemInput["unit"][] = ["kg", "piece", "glass", "other"];

export default function CustomItemForm({ onAdd }: CustomItemFormProps) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unit, setUnit] = useState<CustomItemInput["unit"]>("kg");
  const [instructions, setInstructions] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !quantity.trim()) {
      setError("Please enter both the item name and quantity.");
      return;
    }
    setError("");
    onAdd({ name: name.trim(), quantity: quantity.trim(), unit, instructions: instructions.trim() });
    setName("");
    setQuantity("");
    setInstructions("");
    setUnit("kg");
  };

  return (
    <div className="rounded-2xl border border-dashed border-maroon/30 bg-beige/50 p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <PackagePlus size={20} className="text-maroon" />
        <h4 className="font-display text-xl font-semibold text-brew">
          Can&apos;t find what you&apos;re looking for?
        </h4>
      </div>
      <p className="mt-1 font-body text-sm text-brew/70">
        Request any item not listed above — we&apos;ll confirm the price with you directly.
      </p>

      <form onSubmit={handleSubmit} className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="custom-item-name" className="mb-1 block font-body text-xs font-medium text-brew/70">
            Item name
          </label>
          <input
            id="custom-item-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Kaju Katli"
            className="w-full rounded-lg border border-maroon/20 bg-white px-3 py-2.5 font-body text-sm text-brew focus:border-gold focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="custom-item-qty" className="mb-1 block font-body text-xs font-medium text-brew/70">
            Quantity
          </label>
          <input
            id="custom-item-qty"
            type="text"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="e.g. 2"
            className="w-full rounded-lg border border-maroon/20 bg-white px-3 py-2.5 font-body text-sm text-brew focus:border-gold focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="custom-item-unit" className="mb-1 block font-body text-xs font-medium text-brew/70">
            Unit
          </label>
          <select
            id="custom-item-unit"
            value={unit}
            onChange={(e) => setUnit(e.target.value as CustomItemInput["unit"])}
            className="w-full rounded-lg border border-maroon/20 bg-white px-3 py-2.5 font-body text-sm text-brew focus:border-gold focus:outline-none"
          >
            {unitOptions.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="custom-item-note" className="mb-1 block font-body text-xs font-medium text-brew/70">
            Special instructions (optional)
          </label>
          <textarea
            id="custom-item-note"
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            rows={2}
            placeholder="Any details that help us prepare it right"
            className="w-full resize-none rounded-lg border border-maroon/20 bg-white px-3 py-2.5 font-body text-sm text-brew focus:border-gold focus:outline-none"
          />
        </div>

        {error && <p className="sm:col-span-2 font-body text-xs text-red-600">{error}</p>}

        <div className="sm:col-span-2">
          <p className="mb-2 font-body text-xs italic text-brew/60">
            Price will be confirmed by Radha Sweets &amp; Bakery.
          </p>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-maroon px-5 py-2.5 font-body text-sm font-semibold text-maroon transition-colors hover:bg-maroon hover:text-cream"
          >
            <PackagePlus size={15} />
            Add Custom Request
          </button>
        </div>
      </form>
    </div>
  );
}
