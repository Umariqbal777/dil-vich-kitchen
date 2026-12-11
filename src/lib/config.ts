export interface SiteConfig {
  brandName: string;
  tagline: string;
  whatsappNumber: string;
  isWhatsappConfigured: boolean;
  phoneDisplay: string;
  thelaAddress: string;
  openingHours: string;
  mapQuery: string;
  mapShareUrl: string;
  currencySymbol: string;
}

function sanitizeEnvText(value: string | undefined, fallback: string): string {
  if (!value) return fallback;
  return value.replace(/[<>]/g, "").trim() || fallback;
}

function sanitizePhoneDigits(value: string | undefined): string {
  if (!value) return "";
  return value.replace(/[^\d]/g, "").slice(0, 15);
}

const rawWhatsapp = sanitizePhoneDigits(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);

export const siteConfig: SiteConfig = {
  brandName: "DIL VICH KITCHEN",
  tagline: "Garam Garam, Fresh Fresh!",
  whatsappNumber: rawWhatsapp,
  isWhatsappConfigured: rawWhatsapp.length >= 10,
  phoneDisplay: sanitizeEnvText(
    process.env.NEXT_PUBLIC_PHONE_DISPLAY,
    "+91 XXXXX XXXXX (Placeholder)"
  ),
  thelaAddress: sanitizeEnvText(
    process.env.NEXT_PUBLIC_THELA_ADDRESS,
    "Pinned Location on Google Maps (28.519605, 77.280099)"
  ),
  openingHours: sanitizeEnvText(
    process.env.NEXT_PUBLIC_OPENING_HOURS,
    "Daily: 4:00 PM – 11:30 PM (Sample Hours)"
  ),
  mapQuery: sanitizeEnvText(process.env.NEXT_PUBLIC_MAP_QUERY, "28.519605,77.280099"),
  mapShareUrl: "https://maps.app.goo.gl/6JPSxL9vg4N1uYVa8",
  currencySymbol: "₹",
};
