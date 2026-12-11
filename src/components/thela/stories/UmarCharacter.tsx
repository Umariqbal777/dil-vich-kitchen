"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SketchArm } from "../SketchArm";

export type UmarMode = "idle" | "walking" | "relaxed" | "shocked" | "running";

interface UmarCharacterProps {
  mode: UmarMode;
  facing?: "right" | "left";
  lookUp?: boolean;
  lookBack?: boolean;
  hasSplat?: boolean;
  speech?: string | null;
}

export default function UmarCharacter({
  mode,
  facing = "right",
  lookUp = false,
  lookBack = false,
  hasSplat = false,
  speech = null,
}: UmarCharacterProps) {
  const shouldReduceMotion = useReducedMotion();
  const isWalking = mode === "walking";
  const isRunning = mode === "running";
  const isShocked = mode === "shocked";
  const flipX = facing === "left" ? -1 : 1;

  return (
    <g filter="url(#pencil-wobble)" aria-label="Umar character">
      {/* Hand-drawn Speech Bubble */}
      {speech && (
        <motion.g initial={{ opacity: 0, y: 6, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}>
          <path
            d="M-104 -126 Q0 -134 104 -126 Q110 -108 104 -90 Q14 -86 6 -88 L0 -78 L-6 -88 Q-98 -86 -104 -90 Q-110 -108 -104 -126 Z"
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

      {/* Funny Hand-Drawn Shock Reaction Lines */}
      {(isShocked || isRunning) && (
        <g stroke="#C64B39" strokeWidth="2" strokeLinecap="round">
          <line x1="-24" y1="-58" x2="-32" y2="-66" />
          <line x1="24" y1="-58" x2="32" y2="-66" />
          <line x1="0" y1="-65" x2="0" y2="-75" />
        </g>
      )}

      {/* Ground Shadow */}
      <ellipse cx="0" cy="54" rx="20" ry="5.5" fill="url(#pencil-hatch)" />

      <g transform={`scale(${flipX}, 1)`}>
        {/* Back Leg */}
        <motion.g
          animate={
            shouldReduceMotion
              ? {}
              : isRunning
                ? { rotate: [-42, 42, -42] }
                : isWalking
                  ? { rotate: [-18, 18, -18] }
                  : { rotate: 0 }
          }
          transition={{ duration: isRunning ? 0.26 : 0.55, repeat: isRunning || isWalking ? Infinity : 0 }}
        >
          <line x1="-5" y1="18" x2="-7" y2="50" stroke="#3B3530" strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="-4" cy="51" rx="7" ry="3.2" fill="#2B241E" />
        </motion.g>

        {/* Front Leg */}
        <motion.g
          animate={
            shouldReduceMotion
              ? {}
              : isRunning
                ? { rotate: [42, -42, 42] }
                : isWalking
                  ? { rotate: [18, -18, 18] }
                  : { rotate: 0 }
          }
          transition={{ duration: isRunning ? 0.26 : 0.55, repeat: isRunning || isWalking ? Infinity : 0 }}
        >
          <line x1="6" y1="18" x2="8" y2="50" stroke="#3B3530" strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="11" cy="51" rx="7" ry="3.2" fill="#2B241E" />
        </motion.g>

        {/* Casual Everyday Olive/Mustard Tee */}
        <path
          d="M-16 -22 C-16 -28, 16 -28, 16 -22 L19 22 L-19 22 Z"
          fill="#7D9E70"
          stroke="#2B241E"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M-7 -24 Q0 -16 7 -24" fill="none" stroke="#2B241E" strokeWidth="1.6" />

        {/* Back Arm */}
        <g transform="translate(-13, -15)">
          <motion.g
            style={{ transformOrigin: "0px 0px", transformBox: "view-box" }}
            animate={
              shouldReduceMotion
                ? {}
                : isRunning
                  ? { rotate: [-120, -60, -120] }
                  : isWalking
                    ? { rotate: [14, -14, 14] }
                    : { rotate: 0 }
            }
            transition={{ duration: isRunning ? 0.28 : 0.55, repeat: isRunning || isWalking ? Infinity : 0 }}
          >
            <SketchArm
              side="left"
              skinColor="#E8B88C"
              sleeveColor="#7D9E70"
              pose={isShocked || isRunning ? "open" : "relaxed"}
              wristX={-6}
              wristY={22}
            />
          </motion.g>
        </g>

        {/* Front Arm */}
        <g transform="translate(13, -15)">
          <motion.g
            style={{ transformOrigin: "0px 0px", transformBox: "view-box" }}
            animate={
              shouldReduceMotion
                ? {}
                : isRunning
                  ? { rotate: [-60, -125, -60] }
                  : isShocked
                    ? { rotate: -105 }
                    : isWalking
                      ? { rotate: [-14, 14, -14] }
                      : { rotate: 0 }
            }
            transition={{ duration: isRunning ? 0.28 : 0.55, repeat: isRunning || isWalking ? Infinity : 0 }}
          >
            <SketchArm
              side="right"
              skinColor="#E8B88C"
              sleeveColor="#7D9E70"
              pose={isShocked || isRunning ? "open" : "relaxed"}
              wristX={6}
              wristY={22}
            />
          </motion.g>
        </g>

        {/* Head */}
        <g
          transform={`${lookBack ? "scale(-1, 1) " : ""}${lookUp ? "rotate(-14 0 -24)" : ""}`}
        >
          <circle cx="0" cy="-41" r="16.5" fill="#E8B88C" stroke="#2B241E" strokeWidth="2.1" />
          <path
            d="M-16 -43 C-16 -60, 16 -60, 16 -43 C10 -51, -8 -51, -16 -43 Z"
            fill="#2B241E"
          />

          {/* Cartoonish White Bird Splat on Umar's Hair/Shoulder */}
          {hasSplat && (
            <motion.g initial={{ scale: 0.2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
              <path
                d="M-6 -57 C-10 -53, -6 -48, 0 -49 C6 -48, 10 -53, 6 -57 C3 -59, -3 -59, -6 -57 Z"
                fill="#FFFFFF"
                stroke="#2B241E"
                strokeWidth="1.5"
              />
              <circle cx="8" cy="-50" r="2" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1" />
            </motion.g>
          )}

          {/* Eyes & Mouth */}
          {isShocked || isRunning ? (
            <>
              <circle cx="-4" cy="-41" r="3.6" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.4" />
              <circle cx="-4" cy="-41" r="1.4" fill="#2B241E" />
              <circle cx="7" cy="-41" r="3.6" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.4" />
              <circle cx="7" cy="-41" r="1.4" fill="#2B241E" />
              {/* Shock & disgust wavy/open mouth */}
              <path
                d="M-4 -30 Q-1 -33 2 -30 Q5 -27 8 -30"
                stroke="#C64B39"
                strokeWidth="2.4"
                fill="none"
                strokeLinecap="round"
              />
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
    </g>
  );
}
