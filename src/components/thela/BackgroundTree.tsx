"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface FallingLeaf {
  id: number;
  x: number;
  delay: number;
  rotate: number;
}

export default function BackgroundTree() {
  const shouldReduceMotion = useReducedMotion();
  const [fallingLeaves, setFallingLeaves] = useState<FallingLeaf[]>([]);

  const triggerLeafShower = () => {
    const now = Date.now();
    setFallingLeaves([
      { id: now + 1, x: 210, delay: 0, rotate: -40 },
      { id: now + 2, x: 290, delay: 0.14, rotate: 30 },
      { id: now + 3, x: 375, delay: 0.22, rotate: -55 },
      { id: now + 4, x: 460, delay: 0.08, rotate: 45 },
      { id: now + 5, x: 540, delay: 0.25, rotate: -25 },
    ]);
    window.setTimeout(() => setFallingLeaves([]), 2600);
  };

  return (
    <g
      onClick={triggerLeafShower}
      className="cursor-pointer outline-none focus:outline-none"
      role="button"
      tabIndex={0}
      aria-label="Hand-drawn giant tree behind the thela. Click to shake loose falling leaves."
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          triggerLeafShower();
        }
      }}
      filter="url(#pencil-wobble)"
    >
      {/* Pencil Sketch Ground Shadow */}
      <ellipse cx="420" cy="466" rx="225" ry="18" fill="url(#pencil-hatch)" />

      {/* Hand-drawn Tree Trunk & Spreading Branches */}
      <path
        d="M378 466 C384 415, 386 340, 382 256 C380 218, 355 182, 310 154 L334 140 C370 162, 392 184, 404 214 C418 178, 444 146, 488 124 L506 142 C464 168, 444 205, 442 256 C440 342, 452 418, 470 466 Z"
        fill="#B68B65"
        stroke="#2B241E"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Bark Pencil Sketch Lines */}
      <path
        d="M396 445 Q402 365 397 278 M414 452 Q411 350 417 264 M431 446 Q428 370 432 285"
        stroke="#2B241E"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
        opacity="0.65"
      />
      <path
        d="M390 226 Q312 190 245 174 M434 216 Q518 184 584 164"
        stroke="#2B241E"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
        opacity="0.22"
      />
      <path
        d="M390 226 Q312 190 245 174 M434 216 Q518 184 584 164"
        stroke="#B68B65"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />

      {/* Watercolor & Ink Leafy Canopy */}
      <g className={shouldReduceMotion ? "" : "animate-sketch-sway"}>
        {/* Soft Watercolor Under-Washes */}
        <g filter="url(#watercolor-wash)" opacity="0.88">
          <circle cx="242" cy="146" r="76" fill="#4F6D4A" />
          <circle cx="332" cy="96" r="94" fill="#63845A" />
          <circle cx="445" cy="88" r="100" fill="#4F6D4A" />
          <circle cx="556" cy="130" r="84" fill="#63845A" />
          <circle cx="612" cy="166" r="62" fill="#4F6D4A" />
          <circle cx="195" cy="176" r="60" fill="#63845A" />
          <circle cx="378" cy="136" r="78" fill="#7D9E70" />
          <circle cx="485" cy="138" r="74" fill="#7D9E70" />
        </g>

        {/* Hand-Drawn Ink Canopy Outlines */}
        <path
          d="M150 205 C128 175, 145 125, 188 122 C192 75, 245 55, 290 72 C320 28, 395 22, 435 55 C485 25, 558 45, 578 96 C630 102, 668 148, 646 196 C622 222, 570 226, 535 208 C495 228, 435 225, 398 205 C355 228, 288 224, 248 206 C210 225, 165 220, 150 205 Z"
          fill="none"
          stroke="#2B241E"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Leaf Cluster Doodles */}
        <path
          d="M250 112 Q268 95 288 110 M355 78 Q378 62 402 78 M468 90 Q492 75 512 92 M545 142 Q565 130 584 146"
          stroke="#2B241E"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
          opacity="0.5"
        />
      </g>

      {/* Hand-Drawn Decorative Hanging Lights */}
      <path
        d="M235 182 Q315 218 395 194 Q485 220 575 184"
        fill="none"
        stroke="#2B241E"
        strokeWidth="2"
        strokeDasharray="4 2"
      />
      {[
        { cx: 268, cy: 196 },
        { cx: 318, cy: 206 },
        { cx: 368, cy: 200 },
        { cx: 438, cy: 203 },
        { cx: 492, cy: 208 },
        { cx: 542, cy: 195 },
      ].map((bulb, idx) => (
        <g key={idx}>
          <line x1={bulb.cx} y1={bulb.cy - 4} x2={bulb.cx} y2={bulb.cy + 7} stroke="#2B241E" strokeWidth="1.5" />
          <circle cx={bulb.cx} cy={bulb.cy + 11} r="8" fill="#D89A2B" opacity="0.28" />
          <circle cx={bulb.cx} cy={bulb.cy + 11} r="4.2" fill="#FDE68A" stroke="#2B241E" strokeWidth="1.6" />
        </g>
      ))}

      {/* Falling Sketch Leaves on Click */}
      {!shouldReduceMotion &&
        fallingLeaves.map((leaf) => (
          <motion.path
            key={leaf.id}
            d={`M${leaf.x} 165 Q${leaf.x + 8} 158 ${leaf.x + 14} 165 Q${leaf.x + 8} 172 ${leaf.x} 165 Z`}
            fill="#7D9E70"
            stroke="#2B241E"
            strokeWidth="1.5"
            initial={{ y: 0, x: 0, opacity: 1, rotate: leaf.rotate }}
            animate={{
              y: [0, 95, 195, 290],
              x: [0, -16, 20, -8],
              opacity: [1, 1, 0.85, 0],
              rotate: [leaf.rotate, leaf.rotate + 80, leaf.rotate + 160],
            }}
            transition={{ duration: 2.3, delay: leaf.delay, ease: "easeInOut" }}
          />
        ))}
    </g>
  );
}
