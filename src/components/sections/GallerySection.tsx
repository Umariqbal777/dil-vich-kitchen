"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Brush, Plus } from "lucide-react";
import { MENU_ITEMS, type MenuItemData } from "@/data/menu";
import { siteConfig } from "@/lib/config";
import FoodVisual from "@/components/food/FoodVisual";

interface GallerySectionProps {
  onAddToCart: (item: MenuItemData) => void;
}

export default function GallerySection({ onAddToCart }: GallerySectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(MENU_ITEMS[3].id);

  const galleryItems = MENU_ITEMS.slice(0, 8);
  const selectedItem =
    galleryItems.find((i) => i.id === selectedId) ?? galleryItems[0];

  return (
    <section
      id="gallery"
      className="mx-auto max-w-6xl px-4 py-12 sm:py-16"
      aria-labelledby="gallery-heading"
    >
      <div className="mb-8 text-center">
        <span className="sketch-pill inline-flex items-center gap-1.5 bg-[#F3EAD6] px-3 py-1 font-hand text-xs font-bold text-[#D96E2B]">
          <Brush className="h-3.5 w-3.5" />
          Illustrated Plate Sketchbook
        </span>
        <h2
          id="gallery-heading"
          className="font-sketch mt-2 text-4xl font-bold text-[#2B241E] sm:text-5xl"
        >
          Tap Any Sketch to Inspect
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="sketch-box flex flex-col items-center justify-between bg-[#F3EAD6] p-6 text-center">
          <FoodVisual type={selectedItem.visualType} className="h-36 w-36" />
          <div>
            <span className="sketch-pill bg-[#FBF6EB] px-3 py-1 font-hand text-[11px] font-bold text-[#4F6D4A]">
              {selectedItem.spiceLevel} • {selectedItem.cookingTime}
            </span>
            <h3 className="font-sketch mt-3 text-3xl font-bold text-[#2B241E]">
              {selectedItem.name}
            </h3>
            <p className="mt-2 font-story text-xs leading-relaxed text-[#5A4D41]">
              {selectedItem.description}
            </p>
          </div>
          <div className="mt-5 flex w-full items-center justify-between border-t border-dashed border-[#2B241E]/25 pt-4">
            <span className="font-sketch text-3xl font-bold text-[#C64B39]">
              {siteConfig.currencySymbol}
              {selectedItem.price}
            </span>
            <button
              type="button"
              onClick={() => onAddToCart(selectedItem)}
              className="sketch-pill inline-flex items-center gap-1.5 bg-[#D96E2B] px-4 py-2 font-hand text-xs font-bold text-[#FBF6EB] transition hover:bg-[#C64B39]"
            >
              <Plus className="h-4 w-4" /> Add Plate
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:col-span-2">
          {galleryItems.map((item) => {
            const active = item.id === selectedItem.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                whileHover={shouldReduceMotion ? undefined : { y: -3, rotate: -0.5 }}
                whileTap={{ scale: 0.97 }}
                className={`flex flex-col items-center justify-center rounded-2xl border-2 p-3 text-center transition ${
                  active
                    ? "border-[#2B241E] bg-[#F3EAD6] shadow-md"
                    : "border-dashed border-[#2B241E]/30 bg-[#FBF6EB] hover:border-[#2B241E]"
                }`}
              >
                <FoodVisual type={item.visualType} animateOnHover={false} className="h-16 w-16" />
                <span className="font-sketch mt-2 text-lg font-bold leading-tight text-[#2B241E]">
                  {item.name}
                </span>
                <span className="font-hand text-xs font-bold text-[#C64B39]">
                  {siteConfig.currencySymbol}
                  {item.price}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
