import { formatWeight, priceForWeight, unitLabel, type OrderUnit } from "../data/orderMenu";

export interface CartLine {
  cartId: string;
  name: string;
  unit: OrderUnit | "other";
  quantity: number | string;
  price: number | null; // null = custom item, price to be confirmed
  instructions?: string;
}

export function lineTotal(line: CartLine): number | null {
  if (line.price === null || typeof line.quantity !== "number") return null;
  return line.unit === "kg"
    ? priceForWeight(line.price, line.quantity)
    : line.price * line.quantity;
}

export function cartTotal(cart: CartLine[]): number {
  return cart.reduce((sum, line) => {
    const total = lineTotal(line);
    return total !== null ? sum + total : sum;
  }, 0);
}

export function formatQuantity(line: CartLine): string {
  if (line.unit === "kg" && typeof line.quantity === "number") {
    return formatWeight(line.quantity);
  }
  const unit = line.unit === "other" ? "" : unitLabel[line.unit as OrderUnit];
  return `${line.quantity}${unit ? ` ${unit}` : ""}`;
}

export interface CustomerDetails {
  name: string;
  mobile: string;
  orderType: "Pickup" | "Delivery";
  address: string;
  instructions: string;
}

export function buildOrderMessage(cart: CartLine[], customer: CustomerDetails): string {
  const lines: string[] = [];

  lines.push(`Customer Name: ${customer.name}`);
  lines.push(`Mobile Number: ${customer.mobile}`);
  lines.push(`Order Type: ${customer.orderType}`);
  if (customer.orderType === "Delivery") {
    lines.push(`Address: ${customer.address}`);
  }
  lines.push("");
  lines.push("ORDER ITEMS:");

  cart.forEach((line, i) => {
    const total = lineTotal(line);
    const priceText = total !== null ? `₹${total}` : "Price to be confirmed";
    const namePart = line.price === null ? `Custom: ${line.name}` : line.name;
    const rate =
      line.price !== null && line.unit !== "other"
        ? ` @ ₹${line.price}/${unitLabel[line.unit as OrderUnit]}`
        : "";
    lines.push(`${i + 1}. ${namePart} — ${formatQuantity(line)}${rate} — ${priceText}`);
    if (line.instructions) {
      lines.push(`   Note: ${line.instructions}`);
    }
  });

  const total = cartTotal(cart);
  const hasCustom = cart.some((line) => line.price === null);

  lines.push("");
  lines.push(`Total: ₹${total}${hasCustom ? " (+ items to be confirmed)" : ""}`);

  if (customer.instructions) {
    lines.push("");
    lines.push("Additional Instructions:");
    lines.push(customer.instructions);
  }

  return lines.join("\n");
}
