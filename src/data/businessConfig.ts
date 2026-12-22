// ─────────────────────────────────────────────────────────────────────────
// Central business configuration.
// Edit THIS FILE ONLY to update contact details, hours, or ratings.
// Every component reads from here — nothing is hardcoded elsewhere.
//
// Any value ending in _HERE is a placeholder. Replace it with the real
// value and the corresponding UI (call/WhatsApp buttons, Instagram link)
// will automatically activate — see the `isConfigured` flags below.
// ─────────────────────────────────────────────────────────────────────────

export const businessConfig = {
  businessName: "Radha Sweets & Bakery",
  tagline: "Traditional flavours. Fresh moments.",

  // Legacy / trust copy — years of operation only. No founding year,
  // founder name, or awards have been provided, so none are invented here.
  yearsOfLegacy: "50+",
  legacyBadge: "50+ Years of Tradition",
  legacyLine: "Serving Chidambaram with Love for 50+ Years",

  address: {
    line1: "A.R.B Complex, 85, S Car St",
    line2: "Chidambaram, Tamil Nadu 608001",
    plusCode: "9MWV+V8 Chidambaram, Tamil Nadu",
  },

  openingHours: "9:00 AM – 11:00 PM",
  openingHoursNote: "Open all week",

  priceRange: "₹1 – ₹200 per person",

  services: ["Takeaway", "Delivery", "Dine / On-the-spot"],

  phone: "+918870447749",
  whatsapp: "+91 88704 47749",
  instagramHandle: "@radha_sweetstall50",
  instagram: "https://www.instagram.com/radha_sweetstall50/",

  // Google Maps directions link — built from the real address, safe to use.
  googleMapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Radha+Sweets+%26+Bakery,+A.R.B+Complex,+85,+S+Car+St,+Chidambaram,+Tamil+Nadu+608001",

  // Reviews section content (Section 9 of the brief) uses this figure —
  // it's the more detailed, source-backed number, so it's used site-wide.
  // NOTE: the original brief also mentioned "4.5/5, 20 reviews" earlier on;
  // update this once the owner confirms which figure is current.
  rating: 3.9,
  reviewCount: 8,
};

export const isPhoneConfigured = !businessConfig.phone.endsWith("_HERE");
export const isWhatsappConfigured = !businessConfig.whatsapp.endsWith("_HERE");
export const isInstagramConfigured = !businessConfig.instagram.endsWith("_HERE");

// Exact WhatsApp ordering link, with the pre-filled order message.
// Used for every simple "Order on WhatsApp" button site-wide.
export const whatsappOrderUrl =
  "https://wa.me/918870447749?text=Hi%20Radha%20Sweets%20%26%20Bakery%2C%20I%20would%20like%20to%20place%20an%20order.";

export const whatsappLink = isWhatsappConfigured ? whatsappOrderUrl : undefined;

export const phoneLink = isPhoneConfigured ? `tel:${businessConfig.phone}` : undefined;

// Raw digits-only WhatsApp number, reused by the Online Order cart to build
// a custom pre-filled message (the full itemised order) rather than the
// generic text baked into `whatsappOrderUrl` above.
export const whatsappNumber = businessConfig.whatsapp.replace(/\D/g, "");

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
