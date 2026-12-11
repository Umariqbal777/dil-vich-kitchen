"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface WhiteDogProps {
  onInteract?: () => void;
  storyPose?: "idle" | "alert" | "barking" | "trotting";
  storySpeech?: string | null;
  facingLeft?: boolean;
}

export default function WhiteDog({
  onInteract,
  storyPose = "idle",
  storySpeech = null,
  facingLeft = false,
}: WhiteDogProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isBlinking, setIsBlinking] = useState(false);
  const [isExcited, setIsExcited] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = window.setInterval(() => {
      setIsBlinking(true);
      window.setTimeout(() => setIsBlinking(false), 150);
    }, 4100);
    return () => window.clearInterval(interval);
  }, [shouldReduceMotion]);

  const handleDogClick = () => {
    setIsExcited(true);
    onInteract?.();
    window.setTimeout(() => setIsExcited(false), 2400);
  };

  const activeExcited = isExcited || storyPose === "barking" || storyPose === "trotting";
  const activeAlert = storyPose === "alert" || activeExcited;
  const activeBubble = storySpeech ?? (isExcited ? "Woof! 🐾" : null);

  return (
    <motion.g
      onClick={handleDogClick}
      className="cursor-pointer outline-none focus:outline-none"
      role="button"
      tabIndex={0}
      aria-label="Hand-drawn white dog sitting beside the thela. Click to play."
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleDogClick();
        }
      }}
      animate={
        shouldReduceMotion
          ? {}
          : isExcited
            ? { x: [0, -14, 6, -8, 0], y: [0, -12, 0, -9, 0] }
            : storyPose === "barking"
              ? { y: [0, -9, 0, -7, 0] }
              : storyPose === "trotting"
                ? { y: [0, -6, 0, -6, 0] }
                : { y: [0, -1.5, 0] }
      }
      transition={{
        duration: isExcited ? 1.1 : activeAlert ? 0.55 : 2.6,
        repeat: isExcited ? 1 : Infinity,
        ease: "easeInOut",
      }}
      filter="url(#pencil-wobble)"
    >
      {/* Pencil Sketch Shadow */}
      <ellipse cx="672" cy="482" rx="34" ry="7" fill="url(#pencil-hatch)" />

      {/* Hand-drawn Bark Bubble */}
      {activeBubble && (
        <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}>
          <path
            d="M628 368 Q681 363 734 368 Q737 382 732 395 Q681 399 628 395 Q624 382 628 368 Z"
            fill="#FBF6EB"
            stroke="#2B241E"
            strokeWidth="2"
          />
          <text
            x="681"
            y="386"
            textAnchor="middle"
            fill="#2B241E"
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-kalam), cursive"
          >
            {activeBubble}
          </text>
        </motion.g>
      )}

      {/* Wagging White Tail (pivots cleanly at 694,456) */}
      <g transform="translate(694, 456)">
        <g
          className={shouldReduceMotion ? "" : "animate-sketch-tail"}
          style={{
            transformOrigin: "0px 0px",
            animationDuration: activeExcited ? "0.2s" : "0.6s",
          }}
        >
          <path
            d="M-1 0 Q24 -14 20 -30 Q8 -28 -2 -8 Z"
            fill="#FFFFFF"
            stroke="#2B241E"
            strokeWidth="2"
          />
        </g>
      </g>

      {/* Sitting Body */}
      <ellipse cx="672" cy="454" rx="22" ry="25" fill="#FFFFFF" stroke="#2B241E" strokeWidth="2.2" />
      <ellipse cx="685" cy="475" rx="10" ry="6" fill="#FBF6EB" stroke="#2B241E" strokeWidth="1.8" />
      <rect x="653" y="452" width="9" height="27" rx="4.5" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.8" />
      <rect x="666" y="454" width="9" height="25" rx="4.5" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.8" />

      {/* Tomato Red Collar */}
      <path d="M652 435 Q666 442 681 435" stroke="#C64B39" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="663" cy="440" r="3" fill="#D89A2B" stroke="#2B241E" strokeWidth="1.2" />

      {/* Head (pivots cleanly at neck 664,424) */}
      <g transform={`translate(664, 424) ${facingLeft ? "scale(-1, 1)" : ""}`}>
        <motion.g
          animate={
            shouldReduceMotion
              ? {}
              : activeExcited
                ? { rotate: [0, -12, 12, -8, 0] }
                : activeAlert
                  ? { rotate: -8 }
                  : { rotate: [0, 3, 0, -2, 0] }
          }
          transition={{ duration: activeExcited ? 0.65 : 5, repeat: Infinity }}
        >
          <ellipse cx="-19" cy="-6" rx="7" ry="13" transform="rotate(16 -19 -6)" fill="#F5ECD7" stroke="#2B241E" strokeWidth="1.8" />
          <ellipse cx="20" cy="-6" rx="7" ry="13" transform="rotate(-16 20 -6)" fill="#F5ECD7" stroke="#2B241E" strokeWidth="1.8" />
          <circle cx="0" cy="-6" r="19" fill="#FFFFFF" stroke="#2B241E" strokeWidth="2.2" />
          <ellipse cx="-3" cy="-3" rx="4" ry="2.8" fill="#2B241E" />

          {isBlinking ? (
            <>
              <path d="M-12 -10 Q-9 -8 -6 -10" stroke="#2B241E" strokeWidth="2" fill="none" strokeLinecap="round" />
              <path d="M4 -10 Q7 -8 10 -10" stroke="#2B241E" strokeWidth="2" fill="none" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="-9" cy="-10" r="2.8" fill="#2B241E" />
              <circle cx="7" cy="-10" r="2.8" fill="#2B241E" />
            </>
          )}

          {activeExcited && <path d="M-5 4 Q-2 12 1 4 Z" fill="#C64B39" />}
        </motion.g>
      </g>
    </motion.g>
  );
}
