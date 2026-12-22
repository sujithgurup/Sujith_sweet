import { Minus, Plus } from "lucide-react";
import { formatWeight, unitLabel, unitMin, unitStep, type OrderUnit } from "../../data/orderMenu";

interface QuantitySelectorProps {
  unit: OrderUnit;
  value: number;
  onChange: (value: number) => void;
}

function formatQty(value: number): string {
  // Trim trailing zeros so 1.00 -> "1", 0.50 -> "0.5", but keep 0.25 as-is.
  return Number(value.toFixed(2)).toString();
}

export default function QuantitySelector({ unit, value, onChange }: QuantitySelectorProps) {
  const step = unitStep[unit];
  const min = unitMin[unit];

  const decrease = () => onChange(Math.max(min, Number((value - step).toFixed(2))));
  const increase = () => onChange(Number((value + step).toFixed(2)));

  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-maroon/20 bg-white px-2 py-1">
      <button
        type="button"
        onClick={decrease}
        disabled={value <= min}
        aria-label={`Decrease quantity`}
        className="flex h-8 w-8 items-center justify-center rounded-full text-maroon transition-colors hover:bg-maroon/10 disabled:opacity-30 disabled:hover:bg-transparent"
      >
        <Minus size={15} />
      </button>
      <span className="min-w-[4rem] text-center font-body text-sm font-semibold text-brew">
        {unit === "kg" ? formatWeight(value) : `${formatQty(value)} ${unitLabel[unit]}`}
      </span>
      <button
        type="button"
        onClick={increase}
        aria-label="Increase quantity"
        className="flex h-8 w-8 items-center justify-center rounded-full text-maroon transition-colors hover:bg-maroon/10"
      >
        <Plus size={15} />
      </button>
    </div>
  );
}
