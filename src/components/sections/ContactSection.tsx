"use client";

import { Clock, MessageCircle, Phone, ScrollText } from "lucide-react";
import { siteConfig } from "@/lib/config";

interface ContactSectionProps {
  onOpenCart: () => void;
  totalItems: number;
}

export default function ContactSection({
  onOpenCart,
  totalItems,
}: ContactSectionProps) {
  const directWhatsappUrl = siteConfig.isWhatsappConfigured
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
        `Hi ${siteConfig.brandName}! I would like to place an order.`
      )}`
    : null;

  return (
    <footer
      id="contact"
      className="border-t-4 border-[#2B241E] bg-[#F3EAD6] pt-12 pb-8 text-[#2B241E]"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-8 border-b-2 border-dashed border-[#2B241E]/25 pb-10 md:grid-cols-3">
          <div>
            <h2
              id="contact-heading"
              className="font-sketch text-4xl font-bold text-[#2B241E]"
            >
              DIL VICH <span className="text-[#C64B39]">KITCHEN</span>
            </h2>
            <p className="font-hand mt-1 text-base font-bold text-[#D96E2B]">
              &ldquo;{siteConfig.tagline}&rdquo;
            </p>
            <p className="mt-3 font-story text-xs leading-relaxed text-[#5A4D41]">
              An interactive hand-drawn Indian street-food storybook — sizzling eggs,
              steaming Maggi, and warm hospitality under the giant tree.
            </p>
          </div>

          <div className="space-y-3 text-sm">
            <h3 className="font-sketch text-2xl font-bold text-[#2B241E]">
              Hours &amp; Contact
            </h3>
            <div className="flex items-start gap-2.5 font-story text-xs text-[#5A4D41]">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D96E2B]" />
              <span>{siteConfig.openingHours}</span>
            </div>
            <div className="flex items-start gap-2.5 font-story text-xs text-[#5A4D41]">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D96E2B]" />
              <span>{siteConfig.phoneDisplay}</span>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-sketch text-2xl font-bold text-[#2B241E]">
              Order Your Food
            </h3>
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={onOpenCart}
                className="sketch-pill inline-flex items-center justify-center gap-2 bg-[#D96E2B] px-4 py-2.5 font-hand text-xs font-bold text-[#FBF6EB] transition hover:bg-[#C64B39]"
              >
                <ScrollText className="h-4 w-4" />
                Open Order Slip ({totalItems})
              </button>

              {directWhatsappUrl ? (
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sketch-pill inline-flex items-center justify-center gap-2 bg-[#4F6D4A] px-4 py-2.5 font-hand text-xs font-bold text-[#FBF6EB] transition hover:bg-[#3D5639]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              ) : (
                <span className="rounded-xl border border-dashed border-[#2B241E]/30 bg-[#FBF6EB] px-3 py-2 text-center font-hand text-[11px] text-[#5A4D41]">
                  Build your plate in the Order Slip above &amp; show it at the thela!
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-center font-hand text-xs text-[#5A4D41] sm:flex-row">
          <span>© 2026 {siteConfig.brandName}. Hand-drawn street-food storybook.</span>
          <span>Sketched with warm butter &amp; tawa energy</span>
        </div>
      </div>
    </footer>
  );
}
