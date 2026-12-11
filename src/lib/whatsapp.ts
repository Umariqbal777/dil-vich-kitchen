import { siteConfig } from "./config";
import {
  calculateCartTotal,
  sanitizeUserText,
  type ValidatedCartEntry,
} from "./validation";

export function buildOrderSummaryText(
  entries: ValidatedCartEntry[],
  customerNote?: string
): string {
  const total = calculateCartTotal(entries);
  const lines: string[] = [
    `*${siteConfig.brandName} — New Street-Food Order*`,
    `_${siteConfig.tagline}_`,
    "",
    "*Order Items:*",
  ];

  for (const entry of entries) {
    lines.push(
      `• ${entry.item.name} x${entry.quantity} = ${siteConfig.currencySymbol}${entry.lineTotal}`
    );
  }

  lines.push("");
  lines.push(`*Total Amount:* ${siteConfig.currencySymbol}${total}`);
  lines.push("_(Sample menu prices shown)_");

  const safeNote = customerNote ? sanitizeUserText(customerNote) : "";
  if (safeNote) {
    lines.push(`*Note:* ${safeNote}`);
  }

  lines.push("");
  lines.push("Please confirm preparation time!");

  return lines.join("\n");
}

export function buildWhatsAppOrderUrl(
  entries: ValidatedCartEntry[],
  customerNote?: string
): string | null {
  if (!siteConfig.isWhatsappConfigured || entries.length === 0) {
    return null;
  }

  const message = buildOrderSummaryText(entries, customerNote);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
