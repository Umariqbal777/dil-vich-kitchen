"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SketchArm } from "../SketchArm";

export type GauravMode =
  | "idle"
  | "walking"
  | "receiving"
  | "squeezing"
  | "accident"
  | "surprised";

interface GauravCharacterProps {
  mode: GauravMode;
  hasPlate?: boolean;
  hasBottle?: boolean;
  tiltingBottle?: boolean;
  sauceJet?: boolean;
  hasStain?: boolean;
  speech?: string | null;
}

export default function GauravCharacter({
  mode,
  hasPlate = false,
  hasBottle = false,
  tiltingBottle = false,
  sauceJet = false,
  hasStain = false,
  speech = null,
}: GauravCharacterProps) {
  const shouldReduceMotion = useReducedMotion();
  const isWalking = mode === "walking";
  const isSurprised = mode === "surprised" || mode === "accident";

  return (
    <g filter="url(#pencil-wobble)" aria-label="Gaurav character">
      {/* Hand-drawn Speech Bubble */}
      {speech && (
        <motion.g initial={{ opacity: 0, y: 6, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}>
          <path
            d="M-98 -126 Q0 -134 98 -126 Q105 -108 98 -90 Q14 -86 6 -88 L0 -78 L-6 -88 Q-92 -86 -98 -90 Q-105 -108 -98 -126 Z"
            fill="#FBF6EB"
            stroke="#2B241E"
            strokeWidth="2.1"
          />
          <text
            x="0"
            y="-104"
            textAnchor="middle"
            fill="#C64B39"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="var(--font-kalam), cursive"
          >
            {speech}
          </text>
        </motion.g>
      )}

      {/* Funny Surprise Reaction Lines */}
      {isSurprised && (
        <g stroke="#C64B39" strokeWidth="2" strokeLinecap="round">
          <line x1="-24" y1="-56" x2="-32" y2="-64" />
          <line x1="24" y1="-56" x2="32" y2="-64" />
          <line x1="0" y1="-64" x2="0" y2="-74" />
        </g>
      )}

      {/* Ground Shadow */}
      <ellipse cx="0" cy="54" rx="20" ry="5.5" fill="url(#pencil-hatch)" />

      {/* Back Leg */}
      <motion.g
        animate={shouldReduceMotion ? {} : isWalking ? { rotate: [-18, 18, -18] } : { rotate: 0 }}
        transition={{ duration: 0.55, repeat: isWalking ? Infinity : 0 }}
      >
        <line x1="-5" y1="18" x2="-7" y2="50" stroke="#3B3530" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="-4" cy="51" rx="7" ry="3.2" fill="#2B241E" />
      </motion.g>

      {/* Front Leg */}
      <motion.g
        animate={shouldReduceMotion ? {} : isWalking ? { rotate: [18, -18, 18] } : { rotate: 0 }}
        transition={{ duration: 0.55, repeat: isWalking ? Infinity : 0 }}
      >
        <line x1="6" y1="18" x2="8" y2="50" stroke="#3B3530" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="11" cy="51" rx="7" ry="3.2" fill="#2B241E" />
      </motion.g>

      {/* Casual Cream-Yellow Everyday Shirt */}
      <path
        d="M-16 -22 C-16 -28, 16 -28, 16 -22 L19 22 L-19 22 Z"
        fill="#F3EAD6"
        stroke="#2B241E"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M-7 -24 L0 -14 L7 -24" fill="#E5DAC3" stroke="#2B241E" strokeWidth="1.5" />

      {/* Visible Tomato-Red Sauce Stain on Gaurav's Shirt! */}
      {hasStain && (
        <motion.g initial={{ scale: 0.2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <path
            d="M-7 -6 C-12 -2, -10 10, -2 12 C5 14, 11 7, 7 -2 C4 -8, -3 -9, -7 -6 Z"
            fill="#C64B39"
            stroke="#2B241E"
            strokeWidth="1.4"
          />
          <circle cx="-9" cy="14" r="2.2" fill="#C64B39" />
          <circle cx="8" cy="12" r="1.8" fill="#C64B39" />
        </motion.g>
      )}

      {/* Left Arm holding Plate of Food */}
      <g transform="translate(-12, -14)">
        <SketchArm
          side="left"
          skinColor="#E8B88C"
          sleeveColor="#F3EAD6"
          pose={hasPlate ? "grip" : "relaxed"}
          wristX={hasPlate ? 2 : -6}
          wristY={hasPlate ? 19 : 22}
        />
      </g>
      {hasPlate && (
        <g transform="translate(-14, 6)">
          <ellipse cx="0" cy="0" rx="16" ry="4.5" fill="#FBF6EB" stroke="#2B241E" strokeWidth="1.8" />
          <ellipse cx="0" cy="-2" rx="9" ry="3" fill="#D89A2B" stroke="#2B241E" strokeWidth="1.2" />
        </g>
      )}

      {/* Right Arm holding & Squeezing Sauce Bottle */}
      <g transform="translate(13, -15)">
        <motion.g
          style={{ transformOrigin: "0px 0px", transformBox: "view-box" }}
          animate={
            shouldReduceMotion
              ? {}
              : tiltingBottle
                ? { rotate: -65 }
                : mode === "squeezing"
                  ? { rotate: [-20, -32, -20] }
                  : isWalking
                    ? { rotate: [-14, 14, -14] }
                    : { rotate: 0 }
          }
          transition={{ duration: 0.45, repeat: mode === "squeezing" || isWalking ? Infinity : 0 }}
        >
          <SketchArm
            side="right"
            skinColor="#E8B88C"
            sleeveColor="#F3EAD6"
            pose={hasBottle ? "grip" : isSurprised ? "open" : "relaxed"}
            wristX={7}
            wristY={21}
            heldProp={
              hasBottle ? (
                <g transform="translate(8, 16)">
                  <rect x="-4" y="-12" width="8" height="18" rx="2.5" fill="#C64B39" stroke="#2B241E" strokeWidth="1.5" />
                  <polygon points="-2,-12 2,-12 0,-18" fill="#FBF6EB" stroke="#2B241E" strokeWidth="1.2" />
                </g>
              ) : undefined
            }
          />
        </motion.g>
      </g>

      {/* Visible Red Sauce Jet Missing the Plate & Landing on Shirt */}
      {sauceJet && !shouldReduceMotion && (
        <motion.path
          d="M18 -14 Q6 -12 -2 -2"
          stroke="#C64B39"
          strokeWidth="3.5"
          strokeDasharray="5 3"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0, opacity: 1 }}
          animate={{ pathLength: 1, opacity: [1, 1, 0] }}
          transition={{ duration: 0.65 }}
        />
      )}

      {/* Head (Tilts down to inspect stained shirt when surprised) */}
      <g transform={isSurprised ? "rotate(12 0 -24)" : undefined}>
        <circle cx="0" cy="-41" r="16.5" fill="#E8B88C" stroke="#2B241E" strokeWidth="2.1" />
        {/* Short Curly/Rounded Dark Hair */}
        <path
          d="M-16 -43 C-16 -60, 16 -60, 16 -43 C10 -51, -8 -51, -16 -43 Z"
          fill="#2B241E"
        />

        {/* Eyes */}
        {isSurprised ? (
          <>
            <circle cx="-4" cy="-41" r="3.5" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.4" />
            <circle cx="-4" cy="-40" r="1.4" fill="#2B241E" />
            <circle cx="7" cy="-41" r="3.5" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.4" />
            <circle cx="7" cy="-40" r="1.4" fill="#2B241E" />
            <ellipse cx="2" cy="-31" rx="3.4" ry="4" fill="#C64B39" stroke="#2B241E" strokeWidth="1.3" />
          </>
        ) : (
          <>
            <circle cx="-4" cy="-41" r="2.3" fill="#2B241E" />
            <circle cx="7" cy="-41" r="2.3" fill="#2B241E" />
            <path d="M-3 -32 Q2 -28 8 -32" stroke="#2B241E" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          </>
        )}
      </g>
    </g>
  );
}
