"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SketchArm } from "../SketchArm";

export type UdayMode =
  | "idle"
  | "walking-with-gear"
  | "setting-up"
  | "dancing"
  | "checking-phone"
  | "celebrating";

interface UdayCharacterProps {
  mode: UdayMode;
  speech?: string | null;
}

export default function UdayCharacter({ mode, speech = null }: UdayCharacterProps) {
  const shouldReduceMotion = useReducedMotion();
  const isWalking = mode === "walking-with-gear";
  const isDancing = mode === "dancing";
  const isCelebrating = mode === "celebrating";

  return (
    <g filter="url(#pencil-wobble)" aria-label="Uday making a reel and dancing">
      {/* Hand-drawn Speech Bubble */}
      {speech && (
        <motion.g initial={{ opacity: 0, y: 6, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}>
          <path
            d="M-80 -122 Q0 -128 80 -122 Q86 -106 80 -90 Q12 -86 6 -88 L0 -78 L-6 -88 Q-76 -86 -80 -90 Q-86 -106 -80 -122 Z"
            fill="#FBF6EB"
            stroke="#2B241E"
            strokeWidth="2"
          />
          <text
            x="0"
            y="-102"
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

      {/* Hand-drawn Music Notes & Movement Lines while Dancing */}
      {isDancing && !shouldReduceMotion && (
        <g>
          <motion.text
            x="-34"
            y="-48"
            fill="#C64B39"
            fontSize="16"
            fontWeight="700"
            animate={{ y: [-48, -60, -48], rotate: [-8, 8, -8] }}
            transition={{ duration: 0.9, repeat: Infinity }}
          >
            ♪
          </motion.text>
          <motion.text
            x="26"
            y="-52"
            fill="#D96E2B"
            fontSize="16"
            fontWeight="700"
            animate={{ y: [-52, -64, -52], rotate: [8, -8, 8] }}
            transition={{ duration: 0.85, repeat: Infinity }}
          >
            ♫
          </motion.text>
          <path d="M-28 -8 Q-34 0 -28 8" stroke="#2B241E" strokeWidth="1.5" fill="none" strokeDasharray="3 2" />
          <path d="M28 -8 Q34 0 28 8" stroke="#2B241E" strokeWidth="1.5" fill="none" strokeDasharray="3 2" />
        </g>
      )}

      {/* Ground Shadow */}
      <ellipse cx="0" cy="52" rx="19" ry="5" fill="url(#pencil-hatch)" />

      {/* Back Leg */}
      <motion.g
        animate={
          shouldReduceMotion
            ? {}
            : isDancing
              ? { rotate: [-26, 20, -26] }
              : isWalking
                ? { rotate: [-18, 18, -18] }
                : { rotate: 0 }
        }
        transition={{ duration: isDancing ? 0.36 : 0.55, repeat: isDancing || isWalking ? Infinity : 0 }}
      >
        <line x1="-5" y1="16" x2="-7" y2="48" stroke="#2B241E" strokeWidth="6.5" strokeLinecap="round" />
        <ellipse cx="-4" cy="49" rx="6.5" ry="3" fill="#FBF6EB" stroke="#2B241E" strokeWidth="1.4" />
      </motion.g>

      {/* Front Leg */}
      <motion.g
        animate={
          shouldReduceMotion
            ? {}
            : isDancing
              ? { rotate: [26, -20, 26] }
              : isWalking
                ? { rotate: [18, -18, 18] }
                : { rotate: 0 }
        }
        transition={{ duration: isDancing ? 0.36 : 0.55, repeat: isDancing || isWalking ? Infinity : 0 }}
      >
        <line x1="5" y1="16" x2="7" y2="48" stroke="#2B241E" strokeWidth="6.5" strokeLinecap="round" />
        <ellipse cx="10" cy="49" rx="6.5" ry="3" fill="#FBF6EB" stroke="#2B241E" strokeWidth="1.4" />
      </motion.g>

      {/* Bouncing Upper Body Group */}
      <motion.g
        animate={
          shouldReduceMotion
            ? {}
            : isDancing
              ? { y: [0, -6, 0, -5, 0], rotate: [-4, 4, -4] }
              : isCelebrating
                ? { y: [0, -7, 0] }
                : { y: 0 }
        }
        transition={{ duration: 0.48, repeat: isDancing || isCelebrating ? Infinity : 0 }}
      >
        {/* Trendy Casual Jacket / Tee (Terracotta Orange + Mustard Stripe) */}
        <path
          d="M-15 -20 C-15 -26, 15 -26, 15 -20 L18 20 L-18 20 Z"
          fill="#D96E2B"
          stroke="#2B241E"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <rect x="-5" y="-22" width="10" height="42" fill="#FBF6EB" stroke="#2B241E" strokeWidth="1.4" />

        {/* Back Arm */}
        <g transform="translate(-13, -15)">
          <motion.g
            style={{ transformOrigin: "0px 0px", transformBox: "view-box" }}
            animate={
              shouldReduceMotion
                ? {}
                : isDancing
                  ? { rotate: [-55, 25, -55] }
                  : isCelebrating
                    ? { rotate: -125 }
                    : isWalking
                      ? { rotate: [12, -12, 12] }
                      : { rotate: 0 }
            }
            transition={{ duration: isDancing ? 0.42 : 0.55, repeat: isDancing || isWalking ? Infinity : 0 }}
          >
            <SketchArm
              side="left"
              skinColor="#E8B88C"
              sleeveColor="#FBF6EB"
              pose={isDancing || isCelebrating ? "open" : "relaxed"}
              wristX={-7}
              wristY={23}
            />
          </motion.g>
        </g>

        {/* Front Arm (Carries Tripod & Phone while walking-with-gear) */}
        <g transform="translate(13, -15)">
          <motion.g
            style={{ transformOrigin: "0px 0px", transformBox: "view-box" }}
            animate={
              shouldReduceMotion
                ? {}
                : isDancing
                  ? { rotate: [45, -65, 45] }
                  : isCelebrating
                    ? { rotate: -130 }
                    : mode === "setting-up" || mode === "checking-phone"
                      ? { rotate: -35 }
                      : isWalking
                        ? { rotate: [-12, 12, -12] }
                        : { rotate: 0 }
            }
            transition={{ duration: isDancing ? 0.42 : 0.55, repeat: isDancing || isWalking ? Infinity : 0 }}
          >
            <SketchArm
              side="right"
              skinColor="#E8B88C"
              sleeveColor="#FBF6EB"
              pose={isWalking ? "grip" : isDancing || isCelebrating ? "open" : "relaxed"}
              wristX={7}
              wristY={23}
              heldProp={
                isWalking ? (
                  <g transform="translate(7, 25)">
                    <line x1="0" y1="-10" x2="0" y2="18" stroke="#2B241E" strokeWidth="3" strokeLinecap="round" />
                    <rect x="-4" y="-14" width="8" height="11" rx="1.5" fill="#2B241E" />
                  </g>
                ) : undefined
              }
            />
          </motion.g>
        </g>

        {/* Head */}
        <circle cx="0" cy="-40" r="16" fill="#E8B88C" stroke="#2B241E" strokeWidth="2.1" />
        {/* Stylish Spiky/Wavy Hair */}
        <path
          d="M-16 -43 C-16 -60, 0 -64, 10 -57 C16 -54, 17 -48, 16 -42 C8 -50, -6 -50, -16 -43 Z"
          fill="#2B241E"
        />
        <circle cx="-4" cy="-40" r="2.3" fill="#2B241E" />
        <circle cx="7" cy="-40" r="2.3" fill="#2B241E" />
        <path
          d={isDancing || isCelebrating ? "M-5 -32 Q2 -24 9 -32 Z" : "M-4 -32 Q2 -28 8 -32"}
          stroke="#2B241E"
          strokeWidth="1.8"
          fill={isDancing || isCelebrating ? "#C64B39" : "none"}
          strokeLinecap="round"
        />
      </motion.g>
    </g>
  );
}
