import masalaMilkImg from "../assets/images/masala-milk.webp";
import vegSamosaImg from "../assets/images/veg-samosa.webp";
import onionPakodaImg from "../assets/images/onion-pakoda.webp";
import wheatHalwaImg from "../assets/images/wheat-halwa.webp";
import peanutPakodaImg from "../assets/images/peanut-pakoda.webp";
import gajeraSweetImg from "../assets/images/gajera-sweet.webp";
import andhraMurukkuImg from "../assets/images/andhra-murukku.webp";
import kaaraSevImg from "../assets/images/kaara-sev.webp";
import specialMixtureImg from "../assets/images/special-mixture.webp";
import ladduImg from "../assets/images/laddu.webp";
import jangriImg from "../assets/images/jangri.webp";
import mysorePakImg from "../assets/images/mysore-pak.webp";
import palkovaImg from "../assets/images/palkova.webp";
import otherSweetsImg from "../assets/images/other-sweets.webp";

export type OrderUnit = "kg" | "piece" | "glass";

export interface OrderItem {
  id: string;
  name: string;
  description: string;
  image?: string;
  unit: OrderUnit;
  price: number; // price per unit (per kg / per piece / per glass)
  soldOut?: boolean; // set from the admin page
}

export interface OrderCategory {
  id: string;
  label: string;
  items: OrderItem[];
}

// Quantity step + minimum per unit type, used by the quantity selector.
export const unitStep: Record<OrderUnit, number> = {
  kg: 0.25,
  piece: 1,
  glass: 1,
};

export const unitMin: Record<OrderUnit, number> = {
  kg: 0.25,
  piece: 1,
  glass: 1,
};

// Weight choices offered for per-kg products (in kg).
export const weightOptions = [0.25, 0.5, 0.75, 1] as const;

// 0.25 -> "250 g", 0.75 -> "750 g", 1 -> "1 kg", 1.25 -> "1.25 kg"
export function formatWeight(kg: number): string {
  const grams = Math.round(kg * 1000);
  return grams < 1000 ? `${grams} g` : `${Number((grams / 1000).toFixed(2))} kg`;
}

// Item Price = (Selected Weight in Grams / 1000) × Price Per KG
export function priceForWeight(pricePerKg: number, kg: number): number {
  const grams = Math.round(kg * 1000);
  return Math.round((grams / 1000) * pricePerKg * 100) / 100;
}

export const unitLabel: Record<OrderUnit, string> = {
  kg: "kg",
  piece: "pc",
  glass: "glass",
};

export const orderMenu: OrderCategory[] = [
  {
    id: "drinks",
    label: "Drinks",
    items: [
      {
        id: "order-masala-milk",
        name: "Masala Milk",
        description: "Warm, aromatic spiced milk — a comforting evening favourite.",
        image: masalaMilkImg,
        unit: "glass",
        price: 35,
      },
    ],
  },
  {
    id: "snacks",
    label: "Snacks",
    items: [
      {
        id: "order-onion-pakoda",
        name: "Onion Pakoda",
        description: "Freshly fried, golden and crisp with a classic spice blend.",
        image: onionPakodaImg,
        unit: "kg",
        price: 400,
      },
      {
        id: "order-samosa",
        name: "Samosa",
        description: "Crispy pastry with a flavourful spiced vegetable filling.",
        image: vegSamosaImg,
        unit: "piece",
        price: 15,
      },
    ],
  },
  {
    id: "spicy-snacks",
    label: "Spicy Snacks",
    items: [
      {
        id: "order-mixture",
        name: "Mixture",
        description: "Our signature savoury blend of sev, nuts and lentils.",
        image: specialMixtureImg,
        unit: "kg",
        price: 400,
      },
      {
        id: "order-kaara-sev",
        name: "Kaara Sev",
        description: "Fine, crispy sev with a peppery, spiced crunch.",
        image: kaaraSevImg,
        unit: "kg",
        price: 400,
      },
      {
        id: "order-andhra-murukku",
        name: "Andhra Murukku",
        description: "Crunchy spiral murukku with a bold Andhra-style spice blend.",
        image: andhraMurukkuImg,
        unit: "kg",
        price: 400,
      },
      {
        id: "order-peanut-pakoda",
        name: "Peanut Pakoda",
        description: "Crispy, crunchy and packed with roasted peanut flavour.",
        image: peanutPakodaImg,
        unit: "kg",
        price: 400,
      },
    ],
  },
  {
    id: "regular-sweets",
    label: "Regular Indian Sweets",
    items: [
      {
        id: "order-laddu",
        name: "Laddu",
        description: "Soft, golden boondi laddu rolled with ghee and cardamom.",
        image: ladduImg,
        unit: "kg",
        price: 400,
      },
      {
        id: "order-jangri",
        name: "Jangri",
        description: "Bright, syrup-soaked jangri with a delicate crunch.",
        image: jangriImg,
        unit: "kg",
        price: 400,
      },
      {
        id: "order-mysore-pak",
        name: "Mysore Pak",
        description: "Melt-in-the-mouth Mysore Pak rich with ghee and gram flour.",
        image: mysorePakImg,
        unit: "kg",
        price: 400,
      },
      {
        id: "order-palkova",
        name: "Palkova",
        description: "Slow-cooked milk sweet with a deep caramel note.",
        image: palkovaImg,
        unit: "kg",
        price: 500,
      },
      {
        id: "order-gajera-sweet",
        name: "Gajera Sweet",
        description: "A traditional sweet-shop favourite with gentle sweetness.",
        image: gajeraSweetImg,
        unit: "kg",
        price: 400,
      },
      {
        id: "order-wheat-halwa",
        name: "Wheat Halwa",
        description: "Soft, rich wheat halwa with a classic traditional sweetness.",
        image: wheatHalwaImg,
        unit: "kg",
        price: 500,
      },
      {
        id: "order-other-sweets",
        name: "Other Indian Sweets",
        description: "A rotating selection of classic Indian sweets, freshly made.",
        image: otherSweetsImg,
        unit: "kg",
        price: 400,
      },
    ],
  },
];
