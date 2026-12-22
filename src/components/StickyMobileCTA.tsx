import { MapPin, Phone } from "lucide-react";
import {
  businessConfig,
  isPhoneConfigured,
  isWhatsappConfigured,
  phoneLink,
  whatsappLink,
} from "../data/businessConfig";
import WhatsAppIcon from "./WhatsAppIcon";

export default function StickyMobileCTA() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-gold/30 bg-maroon-dark/95 backdrop-blur-sm md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href={businessConfig.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 flex-col items-center gap-1 py-2.5 text-cream"
      >
        <MapPin size={20} className="text-gold" />
        <span className="text-[11px] font-medium">Directions</span>
      </a>

      <a
        href={phoneLink}
        aria-disabled={!isPhoneConfigured}
        onClick={(e) => {
          if (!isPhoneConfigured) e.preventDefault();
        }}
        className={`flex flex-1 flex-col items-center gap-1 border-x border-gold/20 py-2.5 ${
          isPhoneConfigured ? "text-cream" : "pointer-events-none text-cream/30"
        }`}
      >
        <Phone size={20} className={isPhoneConfigured ? "text-gold" : ""} />
        <span className="text-[11px] font-medium">
          {isPhoneConfigured ? "Call" : "Call soon"}
        </span>
      </a>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-disabled={!isWhatsappConfigured}
        onClick={(e) => {
          if (!isWhatsappConfigured) e.preventDefault();
        }}
        className={`flex flex-1 flex-col items-center gap-1 py-2.5 ${
          isWhatsappConfigured ? "text-cream" : "pointer-events-none text-cream/30"
        }`}
      >
        <WhatsAppIcon size={20} className={isWhatsappConfigured ? "text-[#25D366]" : ""} />
        <span className="text-[11px] font-medium">
          {isWhatsappConfigured ? "WhatsApp" : "Soon"}
        </span>
      </a>
    </div>
  );
}
