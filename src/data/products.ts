import masalaMilkImg from "../assets/images/masala-milk.webp";
import vegSamosaImg from "../assets/images/veg-samosa.webp";
import onionPakodaImg from "../assets/images/onion-pakoda.webp";
import badamMilkImg from "../assets/images/badam-milk.webp";
import roseMilkImg from "../assets/images/rose-milk.webp";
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

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  alt: string;
  badge?: "Popular" | "Special";
}

// All images are bundled locally from src/assets/images/ (no external
// URLs, no stock photography) — the shop's own photos are the source of
// truth. "Other Indian Sweets" has no dedicated photo yet, so it uses a
// clearly-labelled placeholder rather than reusing another product's image.
export const products: Product[] = [
  {
    id: "masala-milk",
    name: "Masala Milk",
    description:
      "Warm, creamy and aromatic masala milk prepared with a comforting blend of traditional flavours — a perfect choice for a relaxing evening.",
    image: masalaMilkImg,
    alt: "Masala Milk at Radha Sweets & Bakery",
    badge: "Popular",
  },
  {
    id: "veg-samosa",
    name: "Veg Samosa",
    description:
      "Golden and crispy on the outside with a flavourful vegetable filling inside. A deliciously spicy and crunchy evening snack.",
    image: vegSamosaImg,
    alt: "Veg Samosa at Radha Sweets & Bakery",
    badge: "Popular",
  },
  {
    id: "onion-pakoda",
    name: "Onion Pakoda",
    description:
      "Freshly prepared with sliced onions and a flavorful South Indian spice blend, fried to a crisp golden perfection.",
    image: onionPakodaImg,
    alt: "Onion Pakoda at Radha Sweets & Bakery",
  },
  {
    id: "badam-milk",
    name: "Badam Milk",
    description:
      "Rich, smooth and refreshing badam milk served chilled, combining a creamy texture with the delicate flavour of almonds.",
    image: badamMilkImg,
    alt: "Badam Milk at Radha Sweets & Bakery",
    badge: "Special",
  },
  {
    id: "rose-milk",
    name: "Rose Milk",
    description:
      "Cool, creamy and refreshing rose milk with a delicate floral sweetness — a perfect drink for a warm day.",
    image: roseMilkImg,
    alt: "Rose Milk at Radha Sweets & Bakery",
  },
  {
    id: "wheat-halwa",
    name: "Wheat Halwa",
    description:
      "Soft, rich and indulgent wheat halwa with a smooth texture and traditional sweetness, bringing the comforting taste of a classic Indian sweet.",
    image: wheatHalwaImg,
    alt: "Wheat Halwa at Radha Sweets & Bakery",
  },
  {
    id: "peanut-pakoda",
    name: "Peanut Pakoda",
    description:
      "Crispy, crunchy and packed with roasted peanut flavour, seasoned with aromatic spices for a satisfying savoury bite.",
    image: peanutPakodaImg,
    alt: "Peanut Pakoda at Radha Sweets & Bakery",
  },
  {
    id: "gajera-sweet",
    name: "Gajera Sweet",
    description:
      "A delightful traditional sweet with a rich texture and gentle sweetness, perfect for enjoying as a classic Indian sweet-shop treat.",
    image: gajeraSweetImg,
    alt: "Gajera Sweet at Radha Sweets & Bakery",
  },
  {
    id: "andhra-murukku",
    name: "Andhra Murukku",
    description:
      "Crunchy spiral murukku with a bold Andhra-style spice blend — a fiery, addictive tea-time favourite.",
    image: andhraMurukkuImg,
    alt: "Andhra Murukku at Radha Sweets & Bakery",
  },
  {
    id: "kaara-sev",
    name: "Kaara Sev",
    description:
      "Fine, crispy sev bursting with a peppery, spiced crunch — a classic savoury you simply can't stop snacking on.",
    image: kaaraSevImg,
    alt: "Kaara Sev at Radha Sweets & Bakery",
  },
  {
    id: "special-mixture",
    name: "Special Mixture",
    description:
      "Our signature blend of crunchy sev, roasted nuts, lentils and spices, tossed together for the perfect savoury bite.",
    image: specialMixtureImg,
    alt: "Special Mixture at Radha Sweets & Bakery",
    badge: "Popular",
  },
  {
    id: "laddu",
    name: "Laddu",
    description:
      "Soft, golden boondi laddu rolled with ghee and cardamom — a festive favourite in every mouthful.",
    image: ladduImg,
    alt: "Laddu at Radha Sweets & Bakery",
  },
  {
    id: "jangri",
    name: "Jangri",
    description:
      "Bright, syrup-soaked jangri with a delicate crunch outside and a juicy sweetness within.",
    image: jangriImg,
    alt: "Jangri at Radha Sweets & Bakery",
  },
  {
    id: "mysore-pak",
    name: "Mysore Pak",
    description:
      "Melt-in-the-mouth Mysore Pak made rich with ghee, gram flour and a hint of cardamom.",
    image: mysorePakImg,
    alt: "Mysore Pak at Radha Sweets & Bakery",
    badge: "Special",
  },
  {
    id: "palkova",
    name: "Palkova",
    description:
      "Slow-cooked milk sweet with a deep caramel note and soft, grainy texture — a Tamil Nadu classic.",
    image: palkovaImg,
    alt: "Palkova at Radha Sweets & Bakery",
  },
  {
    id: "other-sweets",
    name: "Other Indian Sweets",
    description:
      "A rotating selection of classic Indian sweets, freshly prepared in true sweet-shop style.",
    image: otherSweetsImg,
    alt: "Other Indian Sweets at Radha Sweets & Bakery",
  },
];
