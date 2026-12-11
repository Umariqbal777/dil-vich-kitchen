"use client";

import { motion, useReducedMotion } from "framer-motion";

export type OmeletteStage =
  | "none"
  | "laid-egg"
  | "cracking"
  | "mixing"
  | "sizzling"
  | "flipped"
  | "plated";

interface OmeletteCookPropProps {
  stage: OmeletteStage;
}

export default function OmeletteCookProp({ stage }: OmeletteCookPropProps) {
  const shouldReduceMotion = useReducedMotion();

  if (stage === "none") return null;

  return (
    <g filter="url(#pencil-wobble)">
      {/* Stage 1: Single Fresh Egg Laid Beside the Hen with Bounce & Sparkle */}
      {stage === "laid-egg" && (
        <motion.g
          transform="translate(178, 466)"
          initial={shouldReduceMotion ? { scale: 1 } : { y: -12, scale: 0.7 }}
          animate={shouldReduceMotion ? { scale: 1 } : { y: [0, -5, 0], scale: 1 }}
          transition={{ duration: 0.55 }}
        >
          <ellipse cx="0" cy="0" rx="6.5" ry="8.5" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.8" />
          {/* Sparkles */}
          <path d="M-12 -10 L-9 -10 M-10.5 -11.5 L-10.5 -8.5" stroke="#D89A2B" strokeWidth="1.6" />
          <path d="M10 -12 L14 -12 M12 -14 L12 -10" stroke="#D89A2B" strokeWidth="1.6" />
        </motion.g>
      )}

      {/* Stage 2: Owner Cracks That Exact Egg Above the Tawa */}
      {stage === "cracking" && (
        <g transform="translate(284, 304)">
          <motion.g
            initial={shouldReduceMotion ? {} : { y: -8 }}
            animate={shouldReduceMotion ? {} : { y: 0 }}
          >
            {/* Cracked Shell Halves */}
            <path d="M-12 -6 C-12 -16, -2 -16, -2 -6 L-6 -3 Z" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.6" />
            <path d="M2 -6 C2 -16, 12 -16, 12 -6 L6 -3 Z" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.6" />
            {/* Falling Egg White & Yolk */}
            <motion.ellipse
              cx="0"
              cy="14"
              rx="10"
              ry="4"
              fill="#FFFFFF"
              stroke="#2B241E"
              strokeWidth="1.3"
              animate={shouldReduceMotion ? {} : { cy: [8, 24] }}
              transition={{ duration: 0.6, repeat: Infinity }}
            />
            <motion.circle
              cx="0"
              cy="14"
              r="4.5"
              fill="#D89A2B"
              stroke="#2B241E"
              strokeWidth="1.2"
              animate={shouldReduceMotion ? {} : { cy: [8, 24] }}
              transition={{ duration: 0.6, repeat: Infinity }}
            />
          </motion.g>
        </g>
      )}

      {/* Stage 3: Egg White + Yolk + Onion, Chilli & Spices on Hot Tawa */}
      {stage === "mixing" && (
        <g transform="translate(284, 332)">
          <ellipse cx="0" cy="0" rx="26" ry="5.5" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.5" />
          <circle cx="0" cy="-1" r="6" fill="#D89A2B" stroke="#2B241E" strokeWidth="1.2" />
          {/* Chopped Onion, Green Chilli & Spices */}
          <circle cx="-11" cy="0" r="1.8" fill="#C64B39" />
          <circle cx="10" cy="-1" r="1.8" fill="#4F6D4A" />
          <circle cx="-4" cy="2" r="1.5" fill="#D96E2B" />
          <circle cx="6" cy="1.5" r="1.5" fill="#4F6D4A" />
        </g>
      )}

      {/* Stage 4: Sizzling, Bubbling & Steaming Omelette on Tawa */}
      {stage === "sizzling" && (
        <g transform="translate(284, 332)">
          <motion.ellipse
            cx="0"
            cy="0"
            rx="28"
            ry="6"
            fill="#D89A2B"
            stroke="#2B241E"
            strokeWidth="1.7"
            animate={shouldReduceMotion ? {} : { scale: [0.96, 1.04, 0.96] }}
            transition={{ duration: 0.45, repeat: Infinity }}
          />
          <circle cx="-10" cy="-1" r="1.8" fill="#C64B39" />
          <circle cx="11" cy="0" r="1.8" fill="#4F6D4A" />
          {/* Sizzle Bubbles & Heat Waves */}
          {!shouldReduceMotion && (
            <>
              <motion.circle
                cx="-14"
                cy="-6"
                r="2.2"
                fill="#FBF6EB"
                stroke="#2B241E"
                strokeWidth="1"
                animate={{ y: [0, -10], opacity: [1, 0] }}
                transition={{ duration: 0.6, repeat: Infinity }}
              />
              <motion.circle
                cx="14"
                cy="-6"
                r="2.2"
                fill="#FBF6EB"
                stroke="#2B241E"
                strokeWidth="1"
                animate={{ y: [0, -12], opacity: [1, 0] }}
                transition={{ duration: 0.65, delay: 0.2, repeat: Infinity }}
              />
            </>
          )}
        </g>
      )}

      {/* Stage 5: Flipped / Folded Golden Omelette */}
      {stage === "flipped" && (
        <motion.g
          transform="translate(284, 330)"
          initial={shouldReduceMotion ? {} : { y: -22, rotate: 180 }}
          animate={{ y: 0, rotate: 0 }}
          transition={{ duration: 0.5, type: "spring" }}
        >
          <path
            d="M-24 2 C-22 -8, 22 -8, 24 2 C16 6, -16 6, -24 2 Z"
            fill="#D89A2B"
            stroke="#2B241E"
            strokeWidth="1.8"
          />
          <circle cx="-8" cy="-1" r="1.8" fill="#C64B39" />
          <circle cx="8" cy="-1" r="1.8" fill="#4F6D4A" />
        </motion.g>
      )}

      {/* Stage 6: Garnished Omelette Proudly Served on a Plate */}
      {stage === "plated" && (
        <motion.g
          transform="translate(345, 351)"
          initial={shouldReduceMotion ? {} : { scale: 0.7, y: -8 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 220 }}
        >
          <ellipse cx="0" cy="2" rx="22" ry="5.5" fill="#FBF6EB" stroke="#2B241E" strokeWidth="1.9" />
          <path
            d="M-16 0 C-14 -8, 14 -8, 16 0 C10 4, -10 4, -16 0 Z"
            fill="#D89A2B"
            stroke="#2B241E"
            strokeWidth="1.7"
          />
          {/* Coriander & Masala Garnish */}
          <circle cx="-5" cy="-2" r="1.8" fill="#4F6D4A" />
          <circle cx="4" cy="-2" r="1.8" fill="#C64B39" />
          <circle cx="0" cy="-3" r="1.5" fill="#4F6D4A" />
        </motion.g>
      )}
    </g>
  );
}
