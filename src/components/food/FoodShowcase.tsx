"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Feather, Plus } from "lucide-react";
import { MENU_ITEMS, type MenuItemData } from "@/data/menu";
import { siteConfig } from "@/lib/config";
import FoodVisual from "./FoodVisual";

interface FoodShowcaseProps {
  onAddToCart: (item: MenuItemData) => void;
}

export default function FoodShowcase({ onAddToCart }: FoodShowcaseProps) {
  const shouldReduceMotion = useReducedMotion();
  const bestSellers = MENU_ITEMS.filter((item) => item.isBestSeller).slice(0, 6);
  const [activeAnim, setActiveAnim] = useState<"crack" | "flip" | "maggi" | "cheese">("crack");
  const [crackStage, setCrackStage] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion || activeAnim !== "crack") return;
    const interval = window.setInterval(() => {
      setCrackStage((prev) => (prev + 1) % 5);
    }, 750);
    return () => window.clearInterval(interval);
  }, [activeAnim, shouldReduceMotion]);

  const effectiveCrackStage = shouldReduceMotion ? 3 : crackStage;

  return (
    <section
      id="specials"
      className="mx-auto max-w-6xl px-4 py-12 sm:py-16"
      aria-labelledby="specials-heading"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="sketch-pill inline-flex items-center gap-1.5 bg-[#F3EAD6] px-3 py-1 font-hand text-xs font-bold text-[#C64B39]">
            <Feather className="h-3.5 w-3.5" />
            Chapter III: The Food Comes Alive
          </span>
          <h2
            id="specials-heading"
            className="font-sketch mt-2 text-4xl font-bold text-[#2B241E] sm:text-5xl"
          >
            Sketched Fresh on the Tawa
          </h2>
          <p className="mt-1 font-story text-sm text-[#5A4D41] sm:text-base">
            Flip through our cooking sketches and add favorites straight to your order slip.
          </p>
        </div>

        {/* Hand-drawn Sequence Tabs */}
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Hand-drawn cooking sequences"
        >
          {(
            [
              { id: "crack", label: "🥚 Egg Crack" },
              { id: "flip", label: "🍳 Omelette Flip" },
              { id: "maggi", label: "🍜 Maggi Stir" },
              { id: "cheese", label: "🧀 Cheese Melt" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveAnim(tab.id)}
              className={`sketch-pill px-3.5 py-1.5 font-hand text-xs font-bold transition focus:outline-none focus:ring-2 focus:ring-[#2B241E] ${
                activeAnim === tab.id
                  ? "bg-[#D96E2B] text-[#FBF6EB]"
                  : "bg-[#FBF6EB] text-[#2B241E] hover:bg-[#F3EAD6]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Hand-Drawn Cooking Sketchbook Spread */}
      <div className="sketch-box watercolor-wash-yellow mb-10 p-6">
        <div className="grid items-center gap-6 md:grid-cols-2">
          <div className="flex items-center justify-center">
            <svg viewBox="0 0 240 160" className="h-44 w-64" aria-hidden="true">
              {/* Hand-drawn Iron Tawa */}
              <ellipse cx="120" cy="128" rx="85" ry="14" fill="#3B3530" stroke="#2B241E" strokeWidth="2.5" />
              <g className={shouldReduceMotion ? "" : "animate-sketch-flame"}>
                <path d="M90 144 Q98 128 106 144 Z" fill="#D96E2B" stroke="#2B241E" strokeWidth="1.2" />
                <path d="M112 144 Q120 125 128 144 Z" fill="#D89A2B" stroke="#2B241E" strokeWidth="1.2" />
                <path d="M134 144 Q142 128 150 144 Z" fill="#D96E2B" stroke="#2B241E" strokeWidth="1.2" />
              </g>

              {activeAnim === "crack" && (
                <g>
                  {/* Stage 0–2: Whole Egg Cracking & Dripping */}
                  {effectiveCrackStage <= 2 && (
                    <g transform="translate(120, 42)">
                      <ellipse
                        cx="0"
                        cy="0"
                        rx="22"
                        ry="17"
                        fill="#F3CFA4"
                        stroke="#2B241E"
                        strokeWidth="2"
                      />
                      {/* Subtle egg speckles */}
                      <circle cx="-10" cy="-5" r="0.9" fill="#B88454" opacity="0.6" />
                      <circle cx="9" cy="-4" r="0.8" fill="#B88454" opacity="0.6" />
                      <circle cx="-6" cy="7" r="0.8" fill="#B88454" opacity="0.6" />

                      {/* Hairline -> Jagged Crack */}
                      {effectiveCrackStage === 0 && (
                        <path
                          d="M-2 -17 L1 -11 L-2 -6"
                          stroke="#2B241E"
                          strokeWidth="1.5"
                          fill="none"
                          strokeLinecap="round"
                        />
                      )}
                      {effectiveCrackStage >= 1 && (
                        <path
                          d="M-2 -17 L2 -9 L-3 -2 L3 5 L-1 17"
                          stroke="#2B241E"
                          strokeWidth="1.8"
                          fill="none"
                          strokeLinecap="round"
                        />
                      )}

                      {/* Stage 1: Tiny drop peeking */}
                      {effectiveCrackStage === 1 && (
                        <path
                          d="M-2 17 Q0 24 2 17 Z"
                          fill="#FFFDF7"
                          stroke="#D89A2B"
                          strokeWidth="1"
                        />
                      )}

                      {/* Stage 2: Golden-white egg strand dripping down */}
                      {effectiveCrackStage === 2 && (
                        <motion.path
                          d="M-3 14 Q-1 28 -4 42 Q0 50 4 42 Q2 28 3 14 Z"
                          fill="#FDE68A"
                          stroke="#D89A2B"
                          strokeWidth="1.2"
                          initial={{ scaleY: 0.4, opacity: 0.7 }}
                          animate={{ scaleY: 1, opacity: 1 }}
                          style={{ transformOrigin: "0px 14px" }}
                        />
                      )}
                    </g>
                  )}

                  {/* Stage 3: Two Shell Halves Pull Open & Whole Yolk + White Drops Out */}
                  {effectiveCrackStage === 3 && (
                    <g transform="translate(120, 42)">
                      {/* Trailing Egg White */}
                      <path
                        d="M-16 6 Q-12 28 -13 44 C-13 56, 13 56, 13 44 Q12 28 16 6 Q5 18 0 10 Q-5 18 -16 6 Z"
                        fill="#FFFDF7"
                        stroke="#E5D8B8"
                        strokeWidth="1.5"
                      />
                      {/* Left Shell Half (tilted open) */}
                      <g transform="translate(-14, -4) rotate(-26)">
                        <path
                          d="M-14 0 C-14 -13, 2 -16, 8 -8 L4 -1 L9 5 L4 11 C-4 14, -14 10, -14 0 Z"
                          fill="#F3CFA4"
                          stroke="#2B241E"
                          strokeWidth="1.9"
                        />
                      </g>
                      {/* Right Shell Half (tilted open) */}
                      <g transform="translate(14, -4) rotate(26)">
                        <path
                          d="M14 0 C14 -13, -2 -16, -8 -8 L-4 -1 L-9 5 L-4 11 C4 14, 14 10, 14 0 Z"
                          fill="#F3CFA4"
                          stroke="#2B241E"
                          strokeWidth="1.9"
                        />
                      </g>
                      {/* Whole Plump Golden Yolk Dropping */}
                      <motion.g
                        initial={{ y: 18 }}
                        animate={{ y: 42 }}
                        transition={{ duration: 0.65, ease: "easeIn" }}
                      >
                        <circle cx="0" cy="0" r="10.5" fill="#D89A2B" stroke="#2B241E" strokeWidth="1.6" />
                        <circle cx="-3.5" cy="-3.5" r="2.8" fill="#FEF3C7" opacity="0.85" />
                      </motion.g>
                    </g>
                  )}

                  {/* Stage 4: Egg Lands & Spreads on the Hot Tawa */}
                  {effectiveCrackStage === 4 && (
                    <g transform="translate(120, 122)">
                      <motion.g
                        initial={{ scale: 0.6, opacity: 0.7 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.4, type: "spring" }}
                      >
                        <path
                          d="M-42 0 C-46 -6, -26 -9, 0 -8 C26 -9, 46 -6, 42 0 C38 7, 18 9, 0 8 C-18 9, -38 7, -42 0 Z"
                          fill="#FFFDF7"
                          stroke="#2B241E"
                          strokeWidth="1.6"
                        />
                        <ellipse cx="0" cy="-2" rx="13" ry="8" fill="#D89A2B" stroke="#2B241E" strokeWidth="1.6" />
                        <ellipse cx="-4" cy="-5" rx="3.5" ry="1.8" fill="#FEF3C7" opacity="0.85" />
                      </motion.g>
                    </g>
                  )}
                </g>
              )}

              {activeAnim === "flip" && (
                <g transform="translate(120, 112)">
                  <motion.g
                    animate={
                      shouldReduceMotion
                        ? {}
                        : { y: [0, -46, 0] }
                    }
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <ellipse cx="0" cy="0" rx="44" ry="10" fill="#D89A2B" stroke="#2B241E" strokeWidth="2" />
                    <circle cx="-15" cy="-1" r="2.5" fill="#C64B39" />
                    <circle cx="12" cy="0" r="2.5" fill="#4F6D4A" />
                  </motion.g>
                </g>
              )}

              {activeAnim === "maggi" && (
                <g>
                  {/* Wooden serving board / base */}
                  <ellipse cx="102" cy="128" rx="64" ry="11" fill="#8C5A3C" stroke="#2B241E" strokeWidth="2" />

                  {/* Original Hand-Drawn Yellow & Red Maggi Packet Sitting Beside the Bowl */}
                  <g transform="translate(178, 92) rotate(7)">
                    <rect
                      x="-20"
                      y="-30"
                      width="40"
                      height="56"
                      rx="3"
                      fill="#FACC15"
                      stroke="#2B241E"
                      strokeWidth="2"
                    />
                    {/* Red bottom band */}
                    <rect x="-20" y="12" width="40" height="14" rx="2" fill="#C64B39" stroke="#2B241E" strokeWidth="1.6" />
                    {/* Red Maggi Oval Badge */}
                    <ellipse cx="0" cy="-12" rx="14" ry="8" fill="#C64B39" stroke="#2B241E" strokeWidth="1.4" />
                    <text
                      x="0"
                      y="-9.5"
                      textAnchor="middle"
                      fill="#FEF08A"
                      fontSize="7.5"
                      fontWeight="700"
                      fontFamily="var(--font-caveat), cursive"
                    >
                      Maggi
                    </text>
                    {/* Mini noodle bowl sketch on packet */}
                    <path d="M-11 6 L11 6 C9 15, -9 15, -11 6 Z" fill="#FBF6EB" stroke="#2B241E" strokeWidth="1.2" />
                    <path d="M-9 5 Q-3 0 0 4 Q4 0 9 5" stroke="#D96E2B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  </g>

                  {/* Cute Yellow Maggi Bowl Mascot */}
                  <g transform="translate(102, 92)">
                    {/* Cute Little Arms & White Hands */}
                    <path d="M-38 -2 Q-50 12 -42 26" stroke="#D89A2B" strokeWidth="5.5" strokeLinecap="round" fill="none" />
                    <ellipse cx="-39" cy="27" rx="7" ry="4" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.5" />
                    <path d="M38 -2 Q50 12 42 26" stroke="#D89A2B" strokeWidth="5.5" strokeLinecap="round" fill="none" />
                    <ellipse cx="39" cy="27" rx="7" ry="4" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.5" />

                    {/* Yellow Bowl Body */}
                    <path
                      d="M-40 -14 L40 -14 C38 20, 24 30, 0 30 C-24 30, -38 20, -40 -14 Z"
                      fill="#FACC15"
                      stroke="#2B241E"
                      strokeWidth="2.2"
                    />

                    {/* Big Expressive Cartoon Eyes & Smile */}
                    <circle cx="-13" cy="-2" r="8.5" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.8" />
                    <circle cx="-11.5" cy="-2" r="4.8" fill="#2B241E" />
                    <circle cx="-13" cy="-4" r="1.8" fill="#FFFFFF" />
                    <circle cx="13" cy="-2" r="8.5" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.8" />
                    <circle cx="11.5" cy="-2" r="4.8" fill="#2B241E" />
                    <circle cx="10" cy="-4" r="1.8" fill="#FFFFFF" />
                    {/* Rosy Cheeks & Smile */}
                    <ellipse cx="-24" cy="5" rx="4" ry="2" fill="#C64B39" opacity="0.35" />
                    <ellipse cx="24" cy="5" rx="4" ry="2" fill="#C64B39" opacity="0.35" />
                    <path d="M-6 8 Q0 13 6 8" stroke="#2B241E" strokeWidth="1.8" fill="none" strokeLinecap="round" />

                    {/* Red Maggi Heart/Oval Badge */}
                    <ellipse cx="0" cy="21" rx="11" ry="5.5" fill="#C64B39" stroke="#2B241E" strokeWidth="1.2" />
                    <text
                      x="0"
                      y="23"
                      textAnchor="middle"
                      fill="#FEF08A"
                      fontSize="6.5"
                      fontWeight="700"
                      fontFamily="var(--font-caveat), cursive"
                    >
                      Maggi
                    </text>

                    {/* Heap of Curly Golden Noodles + Veggies */}
                    <path
                      d="M-38 -14 C-34 -32, 34 -32, 38 -14 Z"
                      fill="#F59E0B"
                      stroke="#2B241E"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M-32 -16 Q-22 -26 -12 -16 Q-2 -27 8 -16 Q18 -26 28 -16"
                      stroke="#FDE047"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path
                      d="M-24 -22 Q-14 -30 -4 -21 Q6 -30 16 -22 Q24 -27 30 -20"
                      stroke="#D97706"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                    {/* Green Peas & Red Chilli Bits */}
                    <circle cx="-18" cy="-20" r="2" fill="#4F6D4A" />
                    <circle cx="14" cy="-22" r="2" fill="#C64B39" />
                    <circle cx="4" cy="-18" r="1.8" fill="#4F6D4A" />

                    {/* Animated Chamach (Spoon) Stirring & Lifting Curly Noodles */}
                    <motion.g
                      animate={
                        shouldReduceMotion
                          ? {}
                          : {
                              x: [-8, 10, -8],
                              y: [0, -14, 0],
                              rotate: [-12, 10, -12],
                            }
                      }
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                      {/* Spoon Handle & Bowl */}
                      <line x1="8" y1="-22" x2="36" y2="-56" stroke="#CBD5E1" strokeWidth="4.5" strokeLinecap="round" />
                      <line x1="8" y1="-22" x2="36" y2="-56" stroke="#2B241E" strokeWidth="1.5" strokeLinecap="round" />
                      <ellipse cx="6" cy="-20" rx="8" ry="4.5" fill="#E2E8F0" stroke="#2B241E" strokeWidth="1.6" />
                      {/* Curly noodle strand hanging from chamach */}
                      <path
                        d="M1 -19 Q-3 -10 2 -4 M7 -18 Q11 -10 6 -3"
                        stroke="#FDE047"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        fill="none"
                      />
                    </motion.g>

                    {/* Rising Steam */}
                    {!shouldReduceMotion && (
                      <g opacity="0.65">
                        <path
                          d="M-16 -36 Q-22 -48 -14 -60"
                          stroke="#5A4D41"
                          strokeWidth="2"
                          strokeDasharray="3 2"
                          strokeLinecap="round"
                          fill="none"
                          className="animate-sketch-steam"
                        />
                        <path
                          d="M12 -36 Q18 -48 10 -62"
                          stroke="#5A4D41"
                          strokeWidth="2"
                          strokeDasharray="3 2"
                          strokeLinecap="round"
                          fill="none"
                          className="animate-sketch-steam"
                        />
                      </g>
                    )}
                  </g>
                </g>
              )}

              {activeAnim === "cheese" && (
                <g>
                  {/* Small Dipping Bowl in Upper-Right */}
                  <g transform="translate(184, 42)">
                    <ellipse cx="0" cy="18" rx="16" ry="4" fill="#2B241E" opacity="0.14" />
                    <path
                      d="M-24 0 L24 0 C22 14, 14 19, 0 19 C-14 19, -22 14, -24 0 Z"
                      fill="#CBD5E1"
                      stroke="#2B241E"
                      strokeWidth="1.8"
                    />
                    <ellipse cx="0" cy="0" rx="24" ry="7" fill="#E2E8F0" stroke="#2B241E" strokeWidth="1.8" />
                    <ellipse cx="0" cy="0" rx="18" ry="4.5" fill="#FDE68A" stroke="#D89A2B" strokeWidth="1.2" />
                    <path d="M-8 0 Q0 -3 9 1" stroke="#FFFDF7" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                  </g>

                  {/* Serving Plate */}
                  <ellipse cx="112" cy="116" rx="82" ry="25" fill="#E2E8F0" stroke="#2B241E" strokeWidth="2" />
                  <ellipse cx="112" cy="113" rx="70" ry="19" fill="#F8FAFC" stroke="#2B241E" strokeWidth="1.2" />

                  {/* Back Grilled Cheese Sandwich Half */}
                  <g>
                    {/* Bottom Bread Slice */}
                    <path
                      d="M72 72 L152 68 L184 106 L154 108 Z"
                      fill="#E5B97E"
                      stroke="#2B241E"
                      strokeWidth="1.8"
                    />
                    {/* Animated Oozing Melted Cheese Layer (Back Half) */}
                    <motion.path
                      d="M76 74 Q94 94 110 84 Q126 98 144 90 Q158 106 174 102 L154 72 Z"
                      fill="#F59E0B"
                      stroke="#2B241E"
                      strokeWidth="1.4"
                      animate={shouldReduceMotion ? {} : { y: [0, 3.5, 0] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                    />
                    {/* Top Toasted Bread Slice with Grill Marks */}
                    <path
                      d="M74 56 L154 52 L190 96 L158 100 Z"
                      fill="#C98A4B"
                      stroke="#2B241E"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M90 62 L150 60 M102 70 L162 68 M116 78 L170 76"
                      stroke="#78350F"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      opacity="0.65"
                    />
                  </g>

                  {/* Front Grilled Cheese Sandwich Half */}
                  <g>
                    {/* Bottom Bread Slice */}
                    <path
                      d="M36 90 L118 86 L146 122 L116 125 Z"
                      fill="#E5B97E"
                      stroke="#2B241E"
                      strokeWidth="1.8"
                    />
                    {/* Animated Oozing Melted Cheese Layer (Front Half) */}
                    <motion.path
                      d="M38 92 Q54 114 70 112 Q84 128 102 118 Q118 128 134 114 L118 90 Z"
                      fill="#FBBF24"
                      stroke="#2B241E"
                      strokeWidth="1.5"
                      animate={shouldReduceMotion ? {} : { y: [0, 4, 0] }}
                      transition={{ duration: 1.6, delay: 0.3, repeat: Infinity, ease: "easeInOut" }}
                    />
                    {/* Glossy cheese highlights */}
                    <path d="M58 104 Q66 112 74 106 M96 110 Q106 116 114 108" stroke="#FEF3C7" strokeWidth="2.2" fill="none" strokeLinecap="round" />

                    {/* Top Toasted Bread Slice with Grill Marks */}
                    <path
                      d="M34 72 L116 68 L152 112 L120 116 Z"
                      fill="#C98A4B"
                      stroke="#2B241E"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M52 78 L112 76 M64 86 L124 84 M78 94 L132 92"
                      stroke="#78350F"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      opacity="0.65"
                    />
                  </g>

                  {/* Rising Steam Wisps */}
                  {!shouldReduceMotion && (
                    <g opacity="0.65">
                      <path
                        d="M96 46 Q90 34 98 22"
                        stroke="#5A4D41"
                        strokeWidth="2"
                        strokeDasharray="3 2"
                        strokeLinecap="round"
                        fill="none"
                        className="animate-sketch-steam"
                      />
                      <path
                        d="M112 44 Q118 32 110 20"
                        stroke="#5A4D41"
                        strokeWidth="2"
                        strokeDasharray="3 2"
                        strokeLinecap="round"
                        fill="none"
                        className="animate-sketch-steam"
                      />
                    </g>
                  )}
                </g>
              )}
            </svg>
          </div>

          <div>
            <span className="font-hand text-xs font-bold uppercase tracking-wider text-[#C64B39]">
              Live Sketchbook Sequence
            </span>
            <h3 className="font-sketch mt-1 text-3xl font-bold text-[#2B241E]">
              {activeAnim === "crack" && "Fresh Eggs Cracked Over Warm Butter"}
              {activeAnim === "flip" && "Golden Masala Omelette Flipped Live"}
              {activeAnim === "maggi" && "Steaming Street Maggi Stirred in Iron Kadhai"}
              {activeAnim === "cheese" && "Rich Melted Cheese Folded Over Hot Classics"}
            </h3>
            <p className="mt-2 font-story text-sm leading-relaxed text-[#5A4D41]">
              Every dish is cooked in front of you under the giant tree — no pre-made plates,
              just hand-roasted spices, butter, and warm hospitality.
            </p>
          </div>
        </div>
      </div>

      {/* Illustrated Dish Notes (Organic Paper Sketches, Not SaaS Cards) */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {bestSellers.map((item) => (
          <motion.article
            key={item.id}
            whileHover={shouldReduceMotion ? undefined : { y: -3, rotate: -0.4 }}
            className="sketch-box flex flex-col justify-between bg-[#FBF6EB] p-5"
          >
            <div className="flex items-start gap-4">
              <FoodVisual type={item.visualType} className="h-20 w-20 shrink-0" />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {item.tag && (
                    <span className="font-hand rounded-full border border-[#C64B39]/40 bg-[#C64B39]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#C64B39]">
                      {item.tag}
                    </span>
                  )}
                  <span className="font-hand text-[11px] font-bold text-[#4F6D4A]">
                    {item.cookingTime}
                  </span>
                </div>
                <h3 className="font-sketch mt-1 text-2xl font-bold text-[#2B241E]">
                  {item.name}
                </h3>
                <p className="mt-1 font-story text-xs leading-relaxed text-[#5A4D41]">
                  {item.description}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-dashed border-[#2B241E]/25 pt-3">
              <div>
                <span className="font-sketch text-2xl font-bold text-[#C64B39]">
                  {siteConfig.currencySymbol}
                  {item.price}
                </span>
                <span className="ml-1.5 font-hand text-[10px] text-[#5A4D41]">sample price</span>
              </div>

              <button
                type="button"
                onClick={() => onAddToCart(item)}
                className="sketch-pill inline-flex items-center gap-1.5 bg-[#2B241E] px-3.5 py-1.5 font-hand text-xs font-bold text-[#FBF6EB] transition hover:bg-[#D96E2B]"
              >
                <Plus className="h-3.5 w-3.5" />
                Add to Slip
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
