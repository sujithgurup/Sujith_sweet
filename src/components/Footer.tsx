import { Instagram } from "lucide-react";
import {
  businessConfig,
  isInstagramConfigured,
  whatsappOrderUrl,
} from "../data/businessConfig";
import KolamDivider from "./KolamDivider";
import WhatsAppIcon from "./WhatsAppIcon";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Legacy", href: "#legacy" },
  { label: "Specials", href: "#specials" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
];

export default function Footer() {
  return (
    <footer className="border-t border-cream/15 bg-maroon-dark pb-28 pt-16 text-cream md:pb-16">
      <KolamDivider className="mb-12 opacity-40" />

      <div className="mx-auto grid max-w-6xl gap-10 px-6 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <h3 className="font-display text-2xl font-semibold">
            {businessConfig.businessName}
          </h3>
          <p className="mt-3 font-body text-sm italic text-cream/70">
            “{businessConfig.tagline}”
          </p>

          {isInstagramConfigured && (
            <a
              href={businessConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Radha Sweets & Bakery on Instagram"
              className="mt-5 inline-flex text-gold hover:text-gold-light"
            >
              <Instagram size={20} />
            </a>
          )}

          <a
            href={whatsappOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 font-body text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-[#20bd5a]"
          >
            <WhatsAppIcon size={16} />
            Order on WhatsApp
          </a>
        </div>

        <div>
          <h4 className="font-body text-sm font-semibold uppercase tracking-wide text-gold">
            Address &amp; Hours
          </h4>
          <p className="mt-4 font-body text-sm text-cream/80">
            {businessConfig.address.line1}
            <br />
            {businessConfig.address.line2}
          </p>
          <p className="mt-3 font-body text-sm text-cream/80">
            {businessConfig.openingHours}
          </p>
        </div>

        <div>
          <h4 className="font-body text-sm font-semibold uppercase tracking-wide text-gold">
            Quick Links
          </h4>
          <ul className="mt-3 space-y-0.5">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block py-2 font-body text-sm text-cream/80 hover:text-gold"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-body text-sm font-semibold uppercase tracking-wide text-gold">
            Services
          </h4>
          <ul className="mt-4 space-y-2">
            {businessConfig.services.map((service) => (
              <li key={service} className="font-body text-sm text-cream/80">
                {service}
              </li>
            ))}
          </ul>
          <p className="mt-6 font-body text-sm text-cream/80">
            Google Rating: {businessConfig.rating.toFixed(1)}/5
          </p>
        </div>
      </div>

      <p className="mt-14 text-center font-body text-xs text-cream/40">
        © {new Date().getFullYear()} {businessConfig.businessName}. All rights
        reserved.
      </p>
    </footer>
  );
}
