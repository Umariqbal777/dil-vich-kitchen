"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ScrollText,
  Trash2,
  X,
} from "lucide-react";
import { siteConfig } from "@/lib/config";
import {
  MAX_ORDER_NOTE_LENGTH,
  type ValidatedCartEntry,
} from "@/lib/validation";
import { buildOrderSummaryText, buildWhatsAppOrderUrl } from "@/lib/whatsapp";

interface ShoppingCartProps {
  isOpen: boolean;
  onClose: () => void;
  entries: ValidatedCartEntry[];
  totalItems: number;
  totalAmount: number;
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function ShoppingCart({
  isOpen,
  onClose,
  entries,
  totalItems,
  totalAmount,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: ShoppingCartProps) {
  const shouldReduceMotion = useReducedMotion();
  const [customerNote, setCustomerNote] = useState("");
  const [copied, setCopied] = useState(false);

  const whatsappUrl = buildWhatsAppOrderUrl(entries, customerNote);
  const summaryText = buildOrderSummaryText(entries, customerNote);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Your Dil Vich Kitchen Order Slip"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#2B241E]/55 backdrop-blur-xs"
          />

          {/* Physical Paper Order Slip Drawer */}
          <motion.aside
            initial={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
            animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l-4 border-[#2B241E] bg-[#FBF6EB] text-[#2B241E] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b-2 border-dashed border-[#2B241E]/30 bg-[#F3EAD6] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ScrollText className="h-5 w-5 text-[#C64B39]" />
                <div>
                  <span className="block font-hand text-[10px] font-bold uppercase tracking-wider text-[#5A4D41]">
                    Chapter V: Order Slip
                  </span>
                  <h2 className="font-sketch text-2xl font-bold leading-none text-[#2B241E]">
                    Your Thela Order ({totalItems})
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close order slip"
                className="rounded-full border border-[#2B241E]/30 p-1.5 text-[#2B241E] transition hover:bg-[#E5DAC3]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Order Items */}
            <div className="flex-1 overflow-y-auto p-5">
              {entries.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="sketch-pill mb-3 flex h-16 w-16 items-center justify-center bg-[#F3EAD6] text-3xl">
                    ✏️
                  </div>
                  <p className="font-sketch text-2xl font-bold text-[#2B241E]">
                    Your order slip is blank!
                  </p>
                  <p className="mt-1 max-w-xs font-story text-xs text-[#5A4D41]">
                    Pick hot Masala Omelette, Cheese Maggi, or Egg Bhurji from the chalkboard menu.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {entries.map(({ item, quantity, lineTotal }) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-[#2B241E]/25 bg-white/75 p-3.5"
                    >
                      <div className="min-w-0 flex-1">
                        <h3 className="font-sketch truncate text-xl font-bold text-[#2B241E]">
                          {item.name}
                        </h3>
                        <p className="font-hand text-xs text-[#5A4D41]">
                          {siteConfig.currencySymbol}
                          {item.price} each
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="sketch-pill inline-flex items-center gap-1.5 bg-[#F3EAD6] p-1">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, quantity - 1)}
                            aria-label={`Decrease ${item.name}`}
                            className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FBF6EB] text-[#2B241E] hover:bg-[#E5DAC3]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[1.2rem] text-center font-hand text-xs font-bold">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, quantity + 1)}
                            aria-label={`Increase ${item.name}`}
                            className="flex h-6 w-6 items-center justify-center rounded-full bg-[#D96E2B] text-white hover:bg-[#C64B39]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="min-w-[3rem] text-right font-sketch text-xl font-bold text-[#C64B39]">
                          {siteConfig.currencySymbol}
                          {lineTotal}
                        </span>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="rounded-lg p-1 text-[#5A4D41] hover:bg-[#C64B39]/15 hover:text-[#C64B39]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}

                  <div className="pt-2">
                    <label
                      htmlFor="order-note"
                      className="block font-hand text-xs font-bold text-[#2B241E]"
                    >
                      Pencil a cooking note (Optional)
                    </label>
                    <input
                      id="order-note"
                      type="text"
                      maxLength={MAX_ORDER_NOTE_LENGTH}
                      value={customerNote}
                      onChange={(e) => setCustomerNote(e.target.value)}
                      placeholder="e.g., Extra butter, less green chilli"
                      className="mt-1 w-full rounded-xl border-2 border-[#2B241E]/30 bg-white px-3 py-2 font-story text-xs text-[#2B241E] placeholder:text-[#5A4D41]/50 focus:border-[#D96E2B] focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            {entries.length > 0 && (
              <div className="border-t-2 border-dashed border-[#2B241E]/30 bg-[#F3EAD6] p-5">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <span className="font-hand text-xs font-bold uppercase tracking-wider text-[#5A4D41]">
                      Total Amount
                    </span>
                    <p className="font-hand text-[11px] text-[#5A4D41]">
                      Sample menu prices
                    </p>
                  </div>
                  <span className="font-sketch text-3xl font-bold text-[#2B241E]">
                    {siteConfig.currencySymbol}
                    {totalAmount}
                  </span>
                </div>

                {!siteConfig.isWhatsappConfigured && (
                  <p className="mb-3 rounded-xl border border-dashed border-[#C64B39]/50 bg-[#FBF6EB] px-3 py-2 font-hand text-[11px] text-[#5A4D41]">
                    Copy your order slip below to share your order or show it at the counter.
                  </p>
                )}

                <div className="flex flex-col gap-2">
                  {whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sketch-pill inline-flex w-full items-center justify-center gap-2 bg-[#4F6D4A] px-5 py-3 font-hand text-sm font-bold text-[#FBF6EB] shadow transition hover:bg-[#3D5639]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Order Now on WhatsApp
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="sketch-pill inline-flex w-full items-center justify-center gap-2 bg-[#D96E2B] px-5 py-3 font-hand text-sm font-bold text-[#FBF6EB] shadow transition hover:bg-[#C64B39]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" /> Order Slip Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" /> Copy Order Slip
                        </>
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={onClearCart}
                    className="w-full rounded-xl py-1.5 font-hand text-xs font-bold text-[#5A4D41] transition hover:text-[#C64B39]"
                  >
                    Erase Order Slip
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
