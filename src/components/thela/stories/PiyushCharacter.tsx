"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SketchArm } from "../SketchArm";

export type PiyushMode = "idle" | "walking" | "talking" | "surprised" | "running";

interface PiyushCharacterProps {
  mode: PiyushMode;
  facing?: "right" | "left";
  lookBack?: boolean;
  speech?: string | null;
}

export default function PiyushCharacter({
  mode,
  facing = "right",
  lookBack = false,
  speech = null,
}: PiyushCharacterProps) {
  const shouldReduceMotion = useReducedMotion();
  const isWalking = mode === "walking" || mode === "talking";
  const isRunning = mode === "running";
  const isSurprised = mode === "surprised";
  const flipX = facing === "left" ? -1 : 1;

  return (
    <g filter="url(#pencil-wobble)" aria-label="Piyush character">
      {/* Hand-drawn Speech Bubble */}
      {speech && (
        <motion.g initial={{ opacity: 0, y: 6, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}>
          <path
            d="M-64 -120 Q0 -126 64 -120 Q70 -104 64 -88 Q12 -84 6 -86 L0 -76 L-6 -86 Q-58 -84 -64 -88 Q-70 -104 -64 -120 Z"
            fill="#FBF6EB"
            stroke="#2B241E"
            strokeWidth="2"
          />
          <text
            x="0"
            y="-100"
            textAnchor="middle"
            fill="#2B241E"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="var(--font-kalam), cursive"
          >
            {speech}
          </text>
        </motion.g>
      )}

      {/* Ground Shadow */}
      <ellipse cx="0" cy="52" rx="19" ry="5" fill="url(#pencil-hatch)" />

      <g transform={`scale(${flipX}, 1)`}>
        {/* Back Leg */}
        <motion.g
          animate={
            shouldReduceMotion
              ? {}
              : isRunning
                ? { rotate: [-40, 40, -40] }
                : isWalking
                  ? { rotate: [-18, 18, -18] }
                  : { rotate: 0 }
          }
          transition={{ duration: isRunning ? 0.28 : 0.55, repeat: isRunning || isWalking ? Infinity : 0 }}
        >
          <line x1="-5" y1="16" x2="-7" y2="48" stroke="#3B3530" strokeWidth="6.5" strokeLinecap="round" />
          <ellipse cx="-4" cy="49" rx="6.5" ry="3" fill="#2B241E" />
        </motion.g>

        {/* Front Leg */}
        <motion.g
          animate={
            shouldReduceMotion
              ? {}
              : isRunning
                ? { rotate: [40, -40, 40] }
                : isWalking
                  ? { rotate: [18, -18, 18] }
                  : { rotate: 0 }
          }
          transition={{ duration: isRunning ? 0.28 : 0.55, repeat: isRunning || isWalking ? Infinity : 0 }}
        >
          <line x1="5" y1="16" x2="7" y2="48" stroke="#3B3530" strokeWidth="6.5" strokeLinecap="round" />
          <ellipse cx="10" cy="49" rx="6.5" ry="3" fill="#2B241E" />
        </motion.g>

        {/* Casual Everyday Shirt (Muted Slate Blue) */}
        <path
          d="M-15 -20 C-15 -26, 15 -26, 15 -20 L18 20 L-18 20 Z"
          fill="#5B7C99"
          stroke="#2B241E"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path d="M-7 -22 L0 -12 L7 -22" fill="#FBF6EB" stroke="#2B241E" strokeWidth="1.4" />

        {/* Back Arm */}
        <g transform="translate(-12, -15)">
          <motion.g
            style={{ transformOrigin: "0px 0px", transformBox: "view-box" }}
            animate={
              shouldReduceMotion
                ? {}
                : isRunning
                  ? { rotate: [42, -42, 42] }
                  : isWalking
                    ? { rotate: [15, -15, 15] }
                    : { rotate: 0 }
            }
            transition={{ duration: isRunning ? 0.28 : 0.55, repeat: isRunning || isWalking ? Infinity : 0 }}
          >
            <SketchArm
              side="left"
              skinColor="#E8B88C"
              sleeveColor="#5B7C99"
              pose={isSurprised ? "open" : "relaxed"}
              wristX={-6}
              wristY={22}
            />
          </motion.g>
        </g>

        {/* Front Arm */}
        <g transform="translate(12, -15)">
          <motion.g
            style={{ transformOrigin: "0px 0px", transformBox: "view-box" }}
            animate={
              shouldReduceMotion
                ? {}
                : isSurprised
                  ? { rotate: -115 }
                  : isRunning
                    ? { rotate: [-42, 42, -42] }
                    : mode === "talking"
                      ? { rotate: [-15, -35, -15] }
                      : isWalking
                        ? { rotate: [-15, 15, -15] }
                        : { rotate: 0 }
            }
            transition={{ duration: isRunning ? 0.28 : 0.55, repeat: isRunning || isWalking ? Infinity : 0 }}
          >
            <SketchArm
              side="right"
              skinColor="#E8B88C"
              sleeveColor="#5B7C99"
              pose={isSurprised || mode === "talking" ? "open" : "relaxed"}
              wristX={6}
              wristY={22}
            />
          </motion.g>
        </g>

        {/* Head */}
        <g transform={lookBack ? "scale(-1, 1)" : undefined}>
          <circle cx="0" cy="-40" r="16" fill="#E8B88C" stroke="#2B241E" strokeWidth="2.1" />
          <path
            d="M-16 -43 C-15 -60, 15 -60, 16 -43 C9 -50, -8 -50, -16 -43 Z"
            fill="#2B241E"
          />

          {isSurprised || isRunning ? (
            <>
              <circle cx="-4" cy="-40" r="3.4" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.4" />
              <circle cx="-3.5" cy="-40" r="1.4" fill="#2B241E" />
              <circle cx="7" cy="-40" r="3.4" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.4" />
              <circle cx="7.5" cy="-40" r="1.4" fill="#2B241E" />
              <ellipse cx="2" cy="-31" rx="3.2" ry="3.8" fill="#C64B39" stroke="#2B241E" strokeWidth="1.3" />
            </>
          ) : (
            <>
              <circle cx="-4" cy="-40" r="2.3" fill="#2B241E" />
              <circle cx="7" cy="-40" r="2.3" fill="#2B241E" />
              <path d="M-3 -32 Q2 -28 8 -32" stroke="#2B241E" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            </>
          )}
        </g>
      </g>
    </g>
  );
}
