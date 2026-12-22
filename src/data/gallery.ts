import masalaMilkImg from "../assets/images/masala-milk.webp";
import vegSamosaImg from "../assets/images/veg-samosa.webp";
import onionPakodaImg from "../assets/images/onion-pakoda.webp";
import badamMilkImg from "../assets/images/badam-milk.webp";
import roseMilkImg from "../assets/images/rose-milk.webp";
import specialMixtureImg from "../assets/images/special-mixture.webp";
import mysorePakImg from "../assets/images/mysore-pak.webp";
import palkovaImg from "../assets/images/palkova.webp";
import jangriImg from "../assets/images/jangri.webp";
import andhraMurukkuImg from "../assets/images/andhra-murukku.webp";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
}

// The shop's own real photography — no stock or external images.
export const galleryImages: GalleryImage[] = [
  { id: "masala-milk", src: masalaMilkImg, alt: "Masala milk at Radha Sweets & Bakery" },
  { id: "veg-samosa", src: vegSamosaImg, alt: "Freshly made veg samosas" },
  { id: "onion-pakoda", src: onionPakodaImg, alt: "Crispy onion pakoda" },
  { id: "badam-milk", src: badamMilkImg, alt: "Chilled badam milk" },
  { id: "rose-milk", src: roseMilkImg, alt: "Refreshing rose milk" },
  { id: "special-mixture", src: specialMixtureImg, alt: "Special savoury mixture" },
  { id: "mysore-pak", src: mysorePakImg, alt: "Mysore Pak sweet" },
  { id: "palkova", src: palkovaImg, alt: "Palkova milk sweet" },
  { id: "jangri", src: jangriImg, alt: "Jangri sweet" },
  { id: "andhra-murukku", src: andhraMurukkuImg, alt: "Andhra-style murukku" },
];
