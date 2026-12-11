"use client";

import { motion, useReducedMotion } from "framer-motion";

export type HenMode = "idle" | "walking" | "laying" | "pleased";

interface HenCharacterProps {
  mode: HenMode;
  facing?: "right" | "left";
  speech?: string | null;
}

export default function HenCharacter({
  mode,
  facing = "right",
  speech = null,
}: HenCharacterProps) {
  const shouldReduceMotion = useReducedMotion();
  const isWalking = mode === "walking";
  const isLaying = mode === "laying";
  const isPleased = mode === "pleased";
  const flipX = facing === "left" ? -1 : 1;

  return (
    <g filter="url(#pencil-wobble)" aria-label="Indian village-style hen">
      {/* Hand-drawn Cluck Bubble */}
      {speech && (
        <motion.g initial={{ opacity: 0, y: 5, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}>
          <path
            d="M-38 -56 Q0 -62 38 -56 Q42 -44 38 -32 Q8 -29 4 -31 L0 -23 L-4 -31 Q-34 -29 -38 -32 Q-42 -44 -38 -56 Z"
            fill="#FBF6EB"
            stroke="#2B241E"
            strokeWidth="1.8"
          />
          <text
            x="0"
            y="-40"
            textAnchor="middle"
            fill="#C64B39"
            fontSize="10.5"
            fontWeight="700"
            fontFamily="var(--font-kalam), cursive"
          >
            {speech}
          </text>
        </motion.g>
      )}

      {/* Ground Shadow */}
      <ellipse cx="0" cy="24" rx="16" ry="4" fill="url(#pencil-hatch)" />

      <g transform={`scale(${flipX}, 1)`}>
        {/* Animated Legs */}
        <motion.g
          animate={
            shouldReduceMotion
              ? {}
              : isWalking
                ? { rotate: [-22, 22, -22] }
                : { rotate: 0 }
          }
          transition={{ duration: 0.4, repeat: isWalking ? Infinity : 0 }}
        >
          <line x1="-4" y1="10" x2="-6" y2="22" stroke="#D89A2B" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M-9 22 L-6 22 L-3 24" stroke="#D89A2B" strokeWidth="2" fill="none" />
        </motion.g>
        <motion.g
          animate={
            shouldReduceMotion
              ? {}
              : isWalking
                ? { rotate: [22, -22, 22] }
                : { rotate: 0 }
          }
          transition={{ duration: 0.4, repeat: isWalking ? Infinity : 0 }}
        >
          <line x1="5" y1="10" x2="7" y2="22" stroke="#D89A2B" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M4 22 L7 22 L10 24" stroke="#D89A2B" strokeWidth="2" fill="none" />
        </motion.g>

        {/* Body + Head Bobbing / Squatting */}
        <motion.g
          animate={
            shouldReduceMotion
              ? {}
              : isLaying
                ? { y: [0, 5, 2, 5, 0], scaleY: [1, 0.9, 1] }
                : isWalking
                  ? { y: [0, -2.5, 0] }
                  : isPleased
                    ? { y: [0, -4, 0] }
                    : {}
          }
          transition={{ duration: isLaying ? 0.55 : 0.45, repeat: Infinity }}
        >
          {/* Tail Feathers */}
          <path
            d="M-14 -4 Q-26 -14 -22 -22 Q-14 -16 -10 -10 Z"
            fill="#C64B39"
            stroke="#2B241E"
            strokeWidth="1.8"
          />

          {/* Plump Cream-Terracotta Hen Body */}
          <ellipse cx="0" cy="0" rx="16" ry="12.5" fill="#F3EAD6" stroke="#2B241E" strokeWidth="2.1" />

          {/* Flapping Wing */}
          <motion.path
            d="M-6 -2 Q2 -6 8 2 Q0 8 -8 4 Z"
            fill="#D96E2B"
            stroke="#2B241E"
            strokeWidth="1.6"
            animate={
              shouldReduceMotion
                ? {}
                : isLaying || isPleased || isWalking
                  ? { rotate: [-8, 14, -8] }
                  : { rotate: 0 }
            }
            transition={{ duration: 0.35, repeat: Infinity }}
            style={{ transformOrigin: "-4px 0px" }}
          />

          {/* Head & Neck */}
          <circle cx="13" cy="-11" r="8.5" fill="#F3EAD6" stroke="#2B241E" strokeWidth="2" />
          {/* Red Comb */}
          <path
            d="M8 -18 Q11 -25 14 -20 Q17 -25 19 -18 Z"
            fill="#C64B39"
            stroke="#2B241E"
            strokeWidth="1.5"
          />
          {/* Red Wattle */}
          <ellipse cx="17" cy="-5" rx="2.5" ry="3.2" fill="#C64B39" stroke="#2B241E" strokeWidth="1.2" />
          {/* Beak */}
          <polygon points="20,-12 26,-10 20,-8" fill="#D89A2B" stroke="#2B241E" strokeWidth="1.4" />
          {/* Expressive Eye */}
          <circle cx="16" cy="-12" r="1.8" fill="#2B241E" />
        </motion.g>
      </g>
    </g>
  );
}
