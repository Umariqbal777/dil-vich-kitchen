"use client";

import { motion, useReducedMotion } from "framer-motion";
import FourBoiledEggsPlate from "./FourBoiledEggsPlate";
import { SketchArm } from "../SketchArm";

export type NarendraMode = "idle" | "walking" | "talking" | "receiving" | "eating";

interface NarendraCharacterProps {
  mode: NarendraMode;
  eggsRemaining?: number;
  hasPlate?: boolean;
  speech?: string | null;
}

export default function NarendraCharacter({
  mode,
  eggsRemaining = 4,
  hasPlate = false,
  speech = null,
}: NarendraCharacterProps) {
  const shouldReduceMotion = useReducedMotion();
  const isWalking = mode === "walking";
  const isTalking = mode === "talking";
  const isEating = mode === "eating";

  return (
    <g filter="url(#pencil-wobble)" aria-label="Narendra the customer">
      {/* Hand-drawn Speech Bubble */}
      {speech && (
        <motion.g
          initial={{ opacity: 0, y: 6, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
        >
          <path
            d="M-95 -125 Q0 -132 95 -125 Q102 -108 95 -92 Q14 -88 6 -90 L0 -80 L-6 -90 Q-90 -88 -95 -92 Q-102 -108 -95 -125 Z"
            fill="#FBF6EB"
            stroke="#2B241E"
            strokeWidth="2.1"
          />
          <text
            x="0"
            y="-104"
            textAnchor="middle"
            fill="#2B241E"
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-kalam), cursive"
          >
            {speech}
          </text>
        </motion.g>
      )}

      {/* Ground Shadow */}
      <ellipse cx="0" cy="54" rx="20" ry="5.5" fill="url(#pencil-hatch)" />

      {/* Back Leg */}
      <motion.g
        animate={
          shouldReduceMotion
            ? {}
            : isWalking
              ? { rotate: [-18, 18, -18] }
              : { rotate: 0 }
        }
        transition={{ duration: 0.55, repeat: isWalking ? Infinity : 0 }}
      >
        <line x1="-5" y1="18" x2="-7" y2="50" stroke="#3B3530" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="-4" cy="51" rx="7" ry="3.2" fill="#2B241E" />
      </motion.g>

      {/* Front Leg */}
      <motion.g
        animate={
          shouldReduceMotion
            ? {}
            : isWalking
              ? { rotate: [18, -18, 18] }
              : { rotate: 0 }
        }
        transition={{ duration: 0.55, repeat: isWalking ? Infinity : 0 }}
      >
        <line x1="6" y1="18" x2="8" y2="50" stroke="#3B3530" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="11" cy="51" rx="7" ry="3.2" fill="#2B241E" />
      </motion.g>

      {/* Casual Everyday Shirt (Muted Sage Green) */}
      <path
        d="M-16 -22 C-16 -28, 16 -28, 16 -22 L19 22 L-19 22 Z"
        fill="#4F6D4A"
        stroke="#2B241E"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M-7 -24 L0 -14 L7 -24" fill="#7D9E70" stroke="#2B241E" strokeWidth="1.5" />

      {/* Back Arm (Holds plate when received) */}
      <g transform="translate(-12, -16)">
        <SketchArm
          side="left"
          skinColor="#DFAA7C"
          sleeveColor="#4F6D4A"
          pose={hasPlate ? "grip" : "relaxed"}
          wristX={hasPlate ? 6 : -6}
          wristY={hasPlate ? 20 : 22}
        />
      </g>

      {/* Plate of 4 Boiled Eggs held by Narendra */}
      {hasPlate && (
        <g transform="translate(22, 4)">
          <FourBoiledEggsPlate count={eggsRemaining} />
        </g>
      )}

      {/* Front Arm (Gesturing when talking, Plate-to-Mouth when eating) */}
      <g transform="translate(12, -16)">
        <motion.g
          style={{ transformOrigin: "0px 0px", transformBox: "view-box" }}
          animate={
            shouldReduceMotion
              ? {}
              : isEating
                ? { rotate: [0, -72, -12, -72, 0] }
                : isTalking
                  ? { rotate: [-25, -48, -20, -45, -25] }
                  : isWalking
                    ? { rotate: [-15, 15, -15] }
                    : { rotate: 0 }
          }
          transition={{
            duration: isEating ? 1.4 : 0.7,
            repeat: isEating || isTalking || isWalking ? Infinity : 0,
          }}
        >
          <SketchArm
            side="right"
            skinColor="#DFAA7C"
            sleeveColor="#4F6D4A"
            pose={isTalking ? "open" : "relaxed"}
            wristX={7}
            wristY={22}
          />
        </motion.g>
      </g>

      {/* Head */}
      <circle cx="0" cy="-42" r="17" fill="#E5AD7E" stroke="#2B241E" strokeWidth="2.2" />
      {/* Short Neat Dark Hair */}
      <path
        d="M-17 -44 C-16 -62, 16 -62, 17 -44 C10 -52, -8 -52, -17 -44 Z"
        fill="#2B241E"
      />
      {/* Friendly Eyes */}
      <circle cx="-4" cy="-42" r="2.4" fill="#2B241E" />
      <circle cx="7" cy="-42" r="2.4" fill="#2B241E" />

      {/* Mouth (Talking / Chewing / Happy Smile) */}
      {isTalking ? (
        <motion.ellipse
          cx="2"
          cy="-32"
          rx="4"
          fill="#C64B39"
          stroke="#2B241E"
          strokeWidth="1.4"
          animate={shouldReduceMotion ? { ry: 3 } : { ry: [1.5, 4.2, 1.8, 3.8, 1.5] }}
          transition={{ duration: 0.45, repeat: Infinity }}
        />
      ) : isEating ? (
        <motion.ellipse
          cx="2"
          cy="-32"
          rx="4"
          fill="#C64B39"
          stroke="#2B241E"
          strokeWidth="1.4"
          animate={shouldReduceMotion ? { ry: 2 } : { ry: [1, 3.2, 1] }}
          transition={{ duration: 0.35, repeat: Infinity }}
        />
      ) : (
        <path d="M-3 -33 Q2 -28 8 -33" stroke="#2B241E" strokeWidth="1.9" fill="none" strokeLinecap="round" />
      )}
    </g>
  );
}
