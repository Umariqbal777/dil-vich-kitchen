"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SketchArm } from "../SketchArm";

export type GirlMode = "idle" | "walking" | "surprised" | "running";

interface GirlCharacterProps {
  mode: GirlMode;
  facing?: "right" | "left";
  lookBack?: boolean;
  speech?: string | null;
}

export default function GirlCharacter({
  mode,
  facing = "right",
  lookBack = false,
  speech = null,
}: GirlCharacterProps) {
  const shouldReduceMotion = useReducedMotion();
  const isWalking = mode === "walking";
  const isRunning = mode === "running";
  const isSurprised = mode === "surprised";

  const flipX = facing === "left" ? -1 : 1;

  return (
    <g filter="url(#pencil-wobble)" aria-label="Young Indian girl character">
      {/* Hand-drawn Speech / Reaction Bubble (never flipped) */}
      {speech && (
        <motion.g
          initial={{ opacity: 0, y: 6, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
        >
          <path
            d="M-56 -112 Q0 -118 56 -112 Q62 -98 56 -84 Q12 -80 6 -82 L0 -72 L-6 -82 Q-52 -80 -56 -84 Q-62 -98 -56 -112 Z"
            fill="#FBF6EB"
            stroke="#2B241E"
            strokeWidth="2"
          />
          <text
            x="0"
            y="-93"
            textAnchor="middle"
            fill="#C64B39"
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-kalam), cursive"
          >
            {speech}
          </text>
        </motion.g>
      )}

      {/* Ground Shadow */}
      <ellipse cx="0" cy="48" rx="18" ry="5" fill="url(#pencil-hatch)" />

      {/* Character Body Group (short height ~22yo Indian girl) */}
      <g transform={`scale(${flipX}, 1)`}>
        {/* Back Leg */}
        <motion.g
          animate={
            shouldReduceMotion
              ? {}
              : isRunning
                ? { rotate: [-38, 38, -38] }
                : isWalking
                  ? { rotate: [-18, 18, -18] }
                  : { rotate: 0 }
          }
          transition={{
            duration: isRunning ? 0.28 : 0.55,
            repeat: isRunning || isWalking ? Infinity : 0,
            ease: "easeInOut",
          }}
        >
          <line x1="-4" y1="16" x2="-6" y2="44" stroke="#2B241E" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="-3" cy="45" rx="6" ry="3" fill="#C64B39" stroke="#2B241E" strokeWidth="1.4" />
        </motion.g>

        {/* Front Leg */}
        <motion.g
          animate={
            shouldReduceMotion
              ? {}
              : isRunning
                ? { rotate: [38, -38, 38] }
                : isWalking
                  ? { rotate: [18, -18, 18] }
                  : { rotate: 0 }
          }
          transition={{
            duration: isRunning ? 0.28 : 0.55,
            repeat: isRunning || isWalking ? Infinity : 0,
            ease: "easeInOut",
          }}
        >
          <line x1="5" y1="16" x2="7" y2="44" stroke="#2B241E" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="10" cy="45" rx="6" ry="3" fill="#C64B39" stroke="#2B241E" strokeWidth="1.4" />
        </motion.g>

        {/* Casual Indian Kurti (Mustard Yellow with watercolor tint) */}
        <path
          d="M-14 -18 C-14 -24, 14 -24, 14 -18 L18 22 L-18 22 Z"
          fill="#D89A2B"
          stroke="#2B241E"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Dupatta / Scarf */}
        <path
          d="M-12 -20 Q0 -6 13 -18 L15 -10 Q0 2 -14 -12 Z"
          fill="#C64B39"
          stroke="#2B241E"
          strokeWidth="1.5"
        />

        {/* Back Arm */}
        <g transform="translate(-12, -14)">
          <motion.g
            animate={
              shouldReduceMotion
                ? {}
                : isRunning
                  ? { rotate: [40, -40, 40] }
                  : isWalking
                    ? { rotate: [15, -15, 15] }
                    : { rotate: 0 }
            }
            transition={{
              duration: isRunning ? 0.28 : 0.55,
              repeat: isRunning || isWalking ? Infinity : 0,
            }}
            style={{ transformOrigin: "0px 0px", transformBox: "view-box" }}
          >
            <SketchArm
              side="left"
              skinColor="#EBB98E"
              sleeveColor="#D89A2B"
              pose={isSurprised ? "open" : "relaxed"}
              wristX={-5}
              wristY={22}
              handScale={0.9}
            />
          </motion.g>
        </g>

        {/* Front Arm */}
        <g transform="translate(12, -14)">
          <motion.g
            animate={
              shouldReduceMotion
                ? {}
                : isSurprised
                  ? { rotate: -115 }
                  : isRunning
                    ? { rotate: [-42, 42, -42] }
                    : isWalking
                      ? { rotate: [-15, 15, -15] }
                      : { rotate: 0 }
            }
            transition={{
              duration: isRunning ? 0.28 : 0.55,
              repeat: isRunning || isWalking ? Infinity : 0,
            }}
            style={{ transformOrigin: "0px 0px", transformBox: "view-box" }}
          >
            <SketchArm
              side="right"
              skinColor="#EBB98E"
              sleeveColor="#D89A2B"
              pose={isSurprised ? "open" : "relaxed"}
              wristX={5}
              wristY={22}
              handScale={0.9}
            />
          </motion.g>
        </g>

        {/* Head (with brief lookBack support) */}
        <g transform={lookBack ? "scale(-1, 1)" : undefined}>
          {/* Ponytail / Braid */}
          <path
            d="M-12 -36 Q-24 -30 -22 -14 Q-16 -18 -13 -28 Z"
            fill="#2B241E"
            stroke="#2B241E"
            strokeWidth="1.5"
          />
          {/* Face */}
          <circle cx="0" cy="-36" r="16" fill="#EBB98E" stroke="#2B241E" strokeWidth="2.1" />
          {/* Hair Bangs / Top */}
          <path
            d="M-16 -38 C-15 -54, 15 -54, 16 -38 C10 -46, -6 -46, -16 -38 Z"
            fill="#2B241E"
          />
          {/* Cute Bindi */}
          <circle cx="5" cy="-41" r="1.4" fill="#C64B39" />

          {/* Expressive Eyes */}
          {isSurprised || isRunning ? (
            <>
              <circle cx="-3" cy="-36" r="3.6" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.4" />
              <circle cx="-2.5" cy="-36" r="1.5" fill="#2B241E" />
              <circle cx="8" cy="-36" r="3.6" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.4" />
              <circle cx="8.5" cy="-36" r="1.5" fill="#2B241E" />
            </>
          ) : (
            <>
              <circle cx="-3" cy="-36" r="2.2" fill="#2B241E" />
              <circle cx="8" cy="-36" r="2.2" fill="#2B241E" />
            </>
          )}

          {/* Mouth (Startled 'O' vs Cute Smile) */}
          {isSurprised || isRunning ? (
            <ellipse cx="3" cy="-27" rx="3.2" ry="4" fill="#C64B39" stroke="#2B241E" strokeWidth="1.3" />
          ) : (
            <path d="M-2 -28 Q3 -24 8 -28" stroke="#2B241E" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          )}
        </g>
      </g>
    </g>
  );
}
