"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function BirdProp() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <g filter="url(#pencil-wobble)" aria-label="Small flying bird">
      {/* Animated Flapping Wing */}
      <motion.path
        d="M-4 -2 Q-12 -18 4 -12 Q10 -6 4 0 Z"
        fill="#EAE0C8"
        stroke="#2B241E"
        strokeWidth="1.8"
        animate={shouldReduceMotion ? {} : { scaleY: [1, -0.7, 1] }}
        transition={{ duration: 0.28, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "0px -2px" }}
      />
      {/* Bird Body */}
      <ellipse cx="0" cy="0" rx="11" ry="6.5" fill="#7D9E70" stroke="#2B241E" strokeWidth="1.8" />
      {/* Tail Feathers */}
      <polygon points="-10,-1 -18,-5 -16,2" fill="#4F6D4A" stroke="#2B241E" strokeWidth="1.4" />
      {/* Head & Beak */}
      <circle cx="10" cy="-3" r="5" fill="#7D9E70" stroke="#2B241E" strokeWidth="1.6" />
      <polygon points="14,-4 20,-2 14,0" fill="#D89A2B" stroke="#2B241E" strokeWidth="1.2" />
      <circle cx="11.5" cy="-4" r="1.2" fill="#2B241E" />
    </g>
  );
}
