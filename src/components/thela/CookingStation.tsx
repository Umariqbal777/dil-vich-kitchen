"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface CookingStationProps {
  onSizzle?: (message: string) => void;
}

export default function CookingStation({ onSizzle }: CookingStationProps) {
  const shouldReduceMotion = useReducedMotion();
  const [tawaBurst, setTawaBurst] = useState(false);
  const [maggiBounce, setMaggiBounce] = useState(false);
  const [eggBounce, setEggBounce] = useState(false);

  const handleTawaClick = () => {
    setTawaBurst(true);
    onSizzle?.("Tssssss! Hot buttered tawa sizzling in the sketchbook!");
    window.setTimeout(() => setTawaBurst(false), 1200);
  };

  const handleMaggiClick = () => {
    setMaggiBounce(true);
    onSizzle?.("Masala Maggi steaming & stirring!");
    window.setTimeout(() => setMaggiBounce(false), 1200);
  };

  const handleEggsClick = () => {
    setEggBounce(true);
    onSizzle?.("Fresh farm eggs ready for the tawa!");
    window.setTimeout(() => setEggBounce(false), 900);
  };

  return (
    <g filter="url(#pencil-wobble)">
      {/* GAS STOVE & SIZZLING TAWA */}
      <g
        onClick={handleTawaClick}
        className="cursor-pointer outline-none focus:outline-none"
        role="button"
        tabIndex={0}
        aria-label="Hand-drawn hot tawa with omelette. Click to sizzle."
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleTawaClick();
          }
        }}
      >
        <rect x="242" y="346" width="84" height="14" rx="3" fill="#64748B" stroke="#2B241E" strokeWidth="2" />
        <circle cx="262" cy="353" r="3" fill="#C64B39" stroke="#2B241E" strokeWidth="1" />

        <g className={shouldReduceMotion ? "" : "animate-sketch-flame"}>
          <path d="M262 346 Q266 334 270 346 Z" fill="#D96E2B" stroke="#2B241E" strokeWidth="1" />
          <path d="M273 346 Q278 331 283 346 Z" fill="#D89A2B" stroke="#2B241E" strokeWidth="1" />
          <path d="M284 346 Q289 332 294 346 Z" fill="#D96E2B" stroke="#2B241E" strokeWidth="1" />
          <path d="M295 346 Q300 334 305 346 Z" fill="#D89A2B" stroke="#2B241E" strokeWidth="1" />
        </g>

        <ellipse cx="284" cy="336" rx="46" ry="7" fill="#3B3530" stroke="#2B241E" strokeWidth="2.2" />
        <rect x="220" y="333" width="22" height="5" rx="2" fill="#5A4D41" stroke="#2B241E" strokeWidth="1.4" />

        <g transform="translate(284, 333)">
          <motion.g
            animate={
              shouldReduceMotion
                ? {}
                : tawaBurst
                  ? { y: [0, -34, 0] }
                  : { y: [0, -1.2, 0] }
            }
            transition={
              tawaBurst
                ? { duration: 0.75, ease: "easeInOut" }
                : { duration: 1.5, repeat: Infinity }
            }
          >
            <ellipse cx="0" cy="0" rx="24" ry="4.5" fill="#FBF6EB" stroke="#2B241E" strokeWidth="1.4" />
            <ellipse cx="0" cy="-1" rx="10" ry="3.5" fill="#D89A2B" stroke="#2B241E" strokeWidth="1.2" />
          </motion.g>
        </g>

        {!shouldReduceMotion && (
          <g opacity="0.7">
            <path
              d="M270 322 Q265 310 272 298"
              stroke="#5A4D41"
              strokeWidth="2"
              strokeDasharray="3 2"
              strokeLinecap="round"
              fill="none"
              className="animate-sketch-steam"
            />
            <path
              d="M294 322 Q300 308 292 294"
              stroke="#5A4D41"
              strokeWidth="2"
              strokeDasharray="3 2"
              strokeLinecap="round"
              fill="none"
              className="animate-sketch-steam"
            />
          </g>
        )}

        {tawaBurst && !shouldReduceMotion && (
          <g>
            {[262, 276, 294, 308].map((sx, idx) => (
              <motion.circle
                key={idx}
                cx={sx}
                cy={328}
                r="2.8"
                fill="#D89A2B"
                stroke="#2B241E"
                strokeWidth="1"
                initial={{ y: 0, opacity: 1 }}
                animate={{ y: -22 - idx * 4, opacity: 0 }}
                transition={{ duration: 0.55 }}
              />
            ))}
          </g>
        )}
      </g>

      {/* STEAMING MAGGI POT */}
      <g
        onClick={handleMaggiClick}
        className="cursor-pointer outline-none focus:outline-none"
        role="button"
        tabIndex={0}
        aria-label="Hand-drawn Maggi cooking pot. Click to stir."
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleMaggiClick();
          }
        }}
      >
        <rect x="444" y="348" width="54" height="12" rx="3" fill="#64748B" stroke="#2B241E" strokeWidth="1.8" />
        <g className={shouldReduceMotion ? "" : "animate-sketch-flame"}>
          <path d="M456 348 Q461 337 466 348 Z" fill="#D96E2B" stroke="#2B241E" strokeWidth="1" />
          <path d="M472 348 Q477 336 482 348 Z" fill="#D89A2B" stroke="#2B241E" strokeWidth="1" />
        </g>

        <path
          d="M446 320 L496 320 L491 346 L451 346 Z"
          fill="#E2E8F0"
          stroke="#2B241E"
          strokeWidth="2.2"
        />
        <motion.path
          d="M450 320 Q458 310 466 318 Q474 309 482 318 Q488 312 493 320"
          stroke="#D89A2B"
          strokeWidth="4.2"
          strokeLinecap="round"
          fill="none"
          animate={
            shouldReduceMotion
              ? {}
              : maggiBounce
                ? { y: [0, -8, 0, -5, 0] }
                : { y: [0, -1, 0] }
          }
          transition={{ duration: maggiBounce ? 0.6 : 2 }}
        />

        {!shouldReduceMotion && (
          <path
            d="M471 308 Q477 296 469 284"
            stroke="#5A4D41"
            strokeWidth="2"
            strokeDasharray="3 2"
            strokeLinecap="round"
            fill="none"
            className="animate-sketch-steam"
          />
        )}
      </g>

      {/* WOVEN EGG BASKET */}
      <motion.g
        onClick={handleEggsClick}
        className="cursor-pointer outline-none focus:outline-none"
        role="button"
        tabIndex={0}
        aria-label="Hand-drawn basket of fresh eggs. Click to bounce."
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleEggsClick();
          }
        }}
        animate={shouldReduceMotion ? {} : eggBounce ? { y: [0, -10, 0, -5, 0] } : {}}
        transition={{ duration: 0.55 }}
      >
        <path
          d="M510 342 L556 342 L549 360 L517 360 Z"
          fill="#C98A4B"
          stroke="#2B241E"
          strokeWidth="2"
        />
        <ellipse cx="523" cy="338" rx="6" ry="8" fill="#FBF6EB" stroke="#2B241E" strokeWidth="1.6" />
        <ellipse cx="534" cy="336" rx="6" ry="8.5" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.6" />
        <ellipse cx="545" cy="338" rx="6" ry="8" fill="#F5ECD7" stroke="#2B241E" strokeWidth="1.6" />
      </motion.g>
    </g>
  );
}
