"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { FoodVisualType } from "@/data/menu";

interface FoodVisualProps {
  type: FoodVisualType;
  animateOnHover?: boolean;
  className?: string;
}

export default function FoodVisual({
  type,
  animateOnHover = true,
  className = "h-20 w-20",
}: FoodVisualProps) {
  const shouldReduceMotion = useReducedMotion();

  const isEggDish =
    type === "boiled-egg" ||
    type === "half-fry" ||
    type === "egg-omelette" ||
    type === "masala-omelette" ||
    type === "cheese-omelette" ||
    type === "egg-bhurji" ||
    type === "double-omelette" ||
    type === "bread-omelette";

  const isMaggiDish =
    type === "plain-maggi" ||
    type === "masala-maggi" ||
    type === "veg-maggi" ||
    type === "cheese-maggi" ||
    type === "egg-maggi" ||
    type === "special-maggi";

  return (
    <motion.svg
      viewBox="0 0 100 100"
      className={className}
      whileHover={animateOnHover && !shouldReduceMotion ? { scale: 1.08, rotate: -2 } : undefined}
      transition={{ type: "spring", stiffness: 260, damping: 16 }}
      aria-hidden="true"
    >
      {/* Hand-drawn Paper Plate */}
      <circle cx="50" cy="54" r="39" fill="#FBF6EB" stroke="#2B241E" strokeWidth="2.4" />
      <circle cx="50" cy="54" r="32" fill="#F3EAD6" stroke="#2B241E" strokeWidth="1.2" strokeDasharray="4 3" />

      {type === "boiled-egg" && (
        <g>
          <ellipse cx="38" cy="55" rx="13" ry="17" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.8" />
          <ellipse cx="62" cy="55" rx="13" ry="17" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.8" />
          <circle cx="38" cy="57" r="6.5" fill="#D89A2B" stroke="#2B241E" strokeWidth="1.2" />
          <circle cx="62" cy="57" r="6.5" fill="#D89A2B" stroke="#2B241E" strokeWidth="1.2" />
          <circle cx="36" cy="53" r="1.2" fill="#C64B39" />
          <circle cx="64" cy="54" r="1.2" fill="#4F6D4A" />
        </g>
      )}

      {type === "half-fry" && (
        <g>
          <path
            d="M27 52 C22 65, 34 78, 52 76 C68 78, 78 64, 72 49 C66 36, 34 38, 27 52 Z"
            fill="#FFFFFF"
            stroke="#2B241E"
            strokeWidth="2"
          />
          <circle cx="51" cy="55" r="11" fill="#D89A2B" stroke="#2B241E" strokeWidth="1.4" />
          <circle cx="47" cy="51" r="3" fill="#FBF6EB" />
        </g>
      )}

      {(type === "egg-omelette" ||
        type === "masala-omelette" ||
        type === "cheese-omelette" ||
        type === "double-omelette") && (
        <g>
          <path
            d="M24 56 C24 38, 76 38, 76 56 C76 69, 62 74, 50 74 C38 74, 24 69, 24 56 Z"
            fill={type === "double-omelette" ? "#D96E2B" : "#D89A2B"}
            stroke="#2B241E"
            strokeWidth="2"
          />
          {type === "masala-omelette" && (
            <>
              <circle cx="39" cy="52" r="2.2" fill="#C64B39" />
              <circle cx="52" cy="49" r="2" fill="#4F6D4A" />
              <circle cx="61" cy="56" r="2.2" fill="#C64B39" />
              <circle cx="46" cy="60" r="2" fill="#4F6D4A" />
            </>
          )}
          {type === "cheese-omelette" && (
            <path
              d="M34 52 Q44 64 52 54 Q60 64 67 52"
              stroke="#FBF6EB"
              strokeWidth="4.2"
              strokeLinecap="round"
              fill="none"
            />
          )}
        </g>
      )}

      {type === "egg-bhurji" && (
        <g>
          <circle cx="40" cy="54" r="9" fill="#D89A2B" stroke="#2B241E" strokeWidth="1.4" />
          <circle cx="54" cy="49" r="10" fill="#D96E2B" stroke="#2B241E" strokeWidth="1.4" />
          <circle cx="60" cy="60" r="9" fill="#D89A2B" stroke="#2B241E" strokeWidth="1.4" />
          <circle cx="45" cy="63" r="8" fill="#E6B655" stroke="#2B241E" strokeWidth="1.4" />
          <circle cx="47" cy="53" r="2" fill="#C64B39" />
          <circle cx="57" cy="57" r="2" fill="#4F6D4A" />
        </g>
      )}

      {type === "bread-omelette" && (
        <g>
          <rect
            x="28"
            y="38"
            width="44"
            height="34"
            rx="6"
            fill="#C98A4B"
            stroke="#2B241E"
            strokeWidth="2"
          />
          <rect x="33" y="42" width="34" height="26" rx="4" fill="#F3EAD6" stroke="#2B241E" strokeWidth="1.2" />
          <path d="M30 56 L70 56 L66 66 L34 66 Z" fill="#D89A2B" stroke="#2B241E" strokeWidth="1.2" />
        </g>
      )}

      {isMaggiDish && (
        <g>
          <path d="M24 54 L76 54 C74 74, 64 80, 50 80 C36 80, 26 74, 24 54 Z" fill="#C64B39" stroke="#2B241E" strokeWidth="2" />
          <path
            d="M27 52 Q34 40 42 50 Q50 38 58 50 Q66 40 73 52"
            stroke="#D89A2B"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M30 47 Q38 35 47 46 Q56 35 68 47"
            stroke="#2B241E"
            strokeWidth="1.3"
            strokeLinecap="round"
            fill="none"
          />
          {(type === "veg-maggi" || type === "special-maggi") && (
            <>
              <circle cx="38" cy="48" r="2.5" fill="#4F6D4A" />
              <circle cx="56" cy="46" r="2.5" fill="#D96E2B" />
              <circle cx="64" cy="50" r="2.2" fill="#4F6D4A" />
            </>
          )}
          {(type === "cheese-maggi" || type === "special-maggi") && (
            <path d="M36 44 Q50 54 64 44" stroke="#FBF6EB" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          )}
          {(type === "egg-maggi" || type === "special-maggi") && (
            <circle cx="50" cy="43" r="5" fill="#D89A2B" stroke="#2B241E" strokeWidth="1.6" />
          )}
        </g>
      )}

      {type === "combo-platter" && (
        <g>
          <rect x="24" y="42" width="24" height="22" rx="4" fill="#D89A2B" stroke="#2B241E" strokeWidth="1.8" />
          <circle cx="62" cy="55" r="14" fill="#C64B39" stroke="#2B241E" strokeWidth="1.8" />
          <path d="M52 53 Q62 43 72 53" stroke="#FBF6EB" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </g>
      )}

      {type === "chai-bun" && (
        <g>
          <path d="M35 42 L65 42 L60 72 L40 72 Z" fill="#C98A4B" stroke="#2B241E" strokeWidth="2" />
          <ellipse cx="50" cy="42" rx="15" ry="4" fill="#D89A2B" stroke="#2B241E" strokeWidth="1.5" />
        </g>
      )}

      {(isEggDish || isMaggiDish || type === "chai-bun") && !shouldReduceMotion && (
        <path
          d="M46 28 Q42 20 48 13 M58 28 Q62 20 56 13"
          stroke="#5A4D41"
          strokeWidth="1.8"
          strokeDasharray="3 2"
          strokeLinecap="round"
          fill="none"
          opacity="0.65"
        />
      )}
    </motion.svg>
  );
}
