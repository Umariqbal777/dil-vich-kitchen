"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ChevronUp, Minus, Plus, Utensils } from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
  type MenuItemData,
} from "@/data/menu";
import { siteConfig } from "@/lib/config";
import type { ValidatedCartEntry } from "@/lib/validation";
import FoodVisual from "@/components/food/FoodVisual";

interface MenuBoardProps {
  isOpen: boolean;
  onToggleOpen: () => void;
  cartEntries: ValidatedCartEntry[];
  onAddItem: (id: string) => void;
  onUpdateQuantity: (id: string, qty: number) => void;
}

export default function MenuBoard({
  isOpen,
  onToggleOpen,
  cartEntries,
  onAddItem,
  onUpdateQuantity,
}: MenuBoardProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("egg");

  const filteredItems = MENU_ITEMS.filter(
    (item) => item.category === activeCategory
  );

  const getQty = (id: string) =>
    cartEntries.find((entry) => entry.item.id === id)?.quantity ?? 0;

  return (
    <section
      id="menu-board"
      className="mx-auto max-w-6xl px-4 py-10 sm:py-14"
      aria-labelledby="menu-board-heading"
    >
      <div className="sketch-box overflow-hidden bg-[#2B241E] text-[#FBF6EB]">
        {/* Chalkboard Header */}
        <button
          type="button"
          onClick={onToggleOpen}
          aria-expanded={isOpen}
          className="flex w-full items-center justify-between gap-4 border-b-2 border-dashed border-[#D89A2B]/50 bg-[#352C25] px-6 py-5 text-left transition hover:bg-[#3F352D]"
        >
          <div className="flex items-center gap-3.5">
            <span className="sketch-pill flex h-11 w-11 items-center justify-center bg-[#D89A2B] text-[#2B241E]">
              <Utensils className="h-5 w-5" />
            </span>
            <div>
              <span className="font-hand text-xs font-bold uppercase tracking-wider text-[#D89A2B]">
                Chapter IV: Explore the Menu
              </span>
              <h2
                id="menu-board-heading"
                className="font-sketch text-3xl font-bold tracking-wide text-[#FBF6EB] sm:text-4xl"
              >
                THELA CHALKBOARD MENU
              </h2>
            </div>
          </div>

          <span className="sketch-pill inline-flex items-center gap-1.5 border-[#FBF6EB]/40 bg-[#2B241E] px-4 py-1.5 font-hand text-xs font-bold text-[#FBF6EB]">
            {isOpen ? (
              <>
                Fold Menu <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                Open Menu <ChevronDown className="h-4 w-4" />
              </>
            )}
          </span>
        </button>

        {/* Illustrated Chalkboard Body */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="menu-board-body"
              initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="p-4 sm:p-8">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed border-[#D89A2B]/40 bg-[#231D18] px-4 py-2.5 font-hand text-xs text-[#F3EAD6]">
                  <span>
                    * Indicative street-food menu prices — customize spice &amp; butter on request!
                  </span>
                  <span className="font-bold text-[#7D9E70]">
                    Hand-cooked fresh on order
                  </span>
                </div>

                {/* Category Tabs */}
                <div
                  className="mb-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
                  role="tablist"
                  aria-label="Menu Categories"
                >
                  {MENU_CATEGORIES.map((cat) => {
                    const active = activeCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveCategory(cat.id)}
                        className={`rounded-2xl border-2 px-3 py-3 text-left transition ${
                          active
                            ? "border-[#D89A2B] bg-[#FBF6EB] text-[#2B241E]"
                            : "border-[#5A4D41] bg-[#352C25] text-[#FBF6EB] hover:border-[#D89A2B]/60"
                        }`}
                      >
                        <div className="font-sketch text-2xl font-bold leading-none">
                          {cat.label}
                        </div>
                        <div
                          className={`mt-1 font-hand text-[11px] font-bold ${
                            active ? "text-[#C64B39]" : "text-[#D89A2B]"
                          }`}
                        >
                          {cat.hindiSubtitle}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Sketchbook Menu Entries */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredItems.map((item: MenuItemData) => {
                    const qty = getQty(item.id);
                    return (
                      <motion.div
                        key={item.id}
                        layout={!shouldReduceMotion}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col justify-between rounded-2xl border-2 border-dashed border-[#5A4D41] bg-[#FBF6EB] p-4 text-[#2B241E]"
                      >
                        <div className="flex items-start gap-3.5">
                          <FoodVisual
                            type={item.visualType}
                            className="h-16 w-16 shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className={`font-hand rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                                  item.spiceLevel === "Chatpata"
                                    ? "border-[#C64B39]/40 bg-[#C64B39]/10 text-[#C64B39]"
                                    : item.spiceLevel === "Medium"
                                      ? "border-[#D96E2B]/40 bg-[#D96E2B]/10 text-[#D96E2B]"
                                      : "border-[#4F6D4A]/40 bg-[#4F6D4A]/10 text-[#4F6D4A]"
                                }`}
                              >
                                {item.spiceLevel}
                              </span>
                              <span className="font-hand text-[10px] text-[#5A4D41]">
                                {item.cookingTime}
                              </span>
                            </div>
                            <h3 className="font-sketch mt-1 text-2xl font-bold leading-tight text-[#2B241E]">
                              {item.name}
                            </h3>
                            <p className="mt-1 font-story text-xs leading-relaxed text-[#5A4D41]">
                              {item.description}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-dashed border-[#2B241E]/25 pt-3">
                          <span className="font-sketch text-2xl font-bold text-[#C64B39]">
                            {siteConfig.currencySymbol}
                            {item.price}
                          </span>

                          {qty === 0 ? (
                            <button
                              type="button"
                              onClick={() => onAddItem(item.id)}
                              className="sketch-pill inline-flex items-center gap-1.5 bg-[#D96E2B] px-3.5 py-1.5 font-hand text-xs font-bold text-[#FBF6EB] transition hover:bg-[#C64B39]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              Add to Slip
                            </button>
                          ) : (
                            <div className="sketch-pill inline-flex items-center gap-2 bg-[#F3EAD6] p-1">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.id, qty - 1)}
                                aria-label={`Decrease ${item.name} quantity`}
                                className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FBF6EB] text-[#2B241E] hover:bg-[#E5DAC3]"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="min-w-[1.25rem] text-center font-hand text-sm font-bold text-[#2B241E]">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.id, qty + 1)}
                                aria-label={`Increase ${item.name} quantity`}
                                className="flex h-7 w-7 items-center justify-center rounded-full bg-[#D96E2B] text-[#FBF6EB] hover:bg-[#C64B39]"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
