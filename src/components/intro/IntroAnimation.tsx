"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pencil } from "lucide-react";

interface IntroAnimationProps {
  onComplete: () => void;
}

export default function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const duration = shouldReduceMotion ? 900 : 3500;
    const timer = window.setTimeout(() => {
      setVisible(false);
      window.setTimeout(onComplete, 450);
    }, duration);

    return () => window.clearTimeout(timer);
  }, [onComplete, shouldReduceMotion]);

  const handleSkip = () => {
    setVisible(false);
    onComplete();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="storybook-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#FBF6EB] px-6 text-center text-[#2B241E]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(43,36,30,0.045) 1px, transparent 0), linear-gradient(to bottom, #FBF6EB, #F3EAD6)",
            backgroundSize: "22px 22px, 100% 100%",
          }}
          role="dialog"
          aria-label="Scene 1: The Drawing Begins"
        >
          {/* Sketchbook Page Margin Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-2xl border-2 border-dashed border-[#2B241E]/20 sm:inset-8"
          />

          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#2B241E]/30 bg-[#F3EAD6] px-3.5 py-1 font-hand text-xs font-bold text-[#5A4D41]">
            <Pencil className="h-3.5 w-3.5 text-[#D96E2B]" />
            Chapter I: The Drawing Begins...
          </div>

          {/* Pencil-Drawing Sequence SVG: Road -> Tree -> Cart */}
          <svg
            viewBox="0 0 360 220"
            className="mb-4 h-48 w-full max-w-sm sm:h-56"
            aria-hidden="true"
          >
            {/* 1. Road Drawn First */}
            <motion.path
              d="M20 192 Q180 184 340 192"
              fill="none"
              stroke="#2B241E"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
            />
            <motion.path
              d="M60 205 Q180 200 300 205"
              fill="none"
              stroke="#5A4D41"
              strokeWidth="1.8"
              strokeDasharray="10 8"
              initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.4, duration: 0.4 }}
            />

            {/* 2. Giant Tree Sketched Behind */}
            <motion.path
              d="M172 190 C174 150, 174 115, 165 90 M190 190 C188 150, 190 115, 200 90"
              fill="none"
              stroke="#2B241E"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.55, duration: 0.7, ease: "easeInOut" }}
            />
            <motion.path
              d="M95 102 C82 78, 108 55, 134 62 C152 34, 212 34, 228 62 C258 56, 276 82, 260 105 C235 120, 125 120, 95 102 Z"
              fill="#7D9E70"
              fillOpacity="0.28"
              stroke="#2B241E"
              strokeWidth="2.4"
              strokeLinecap="round"
              initial={{ pathLength: shouldReduceMotion ? 1 : 0, fillOpacity: 0 }}
              animate={{ pathLength: 1, fillOpacity: 0.28 }}
              transition={{ delay: 0.9, duration: 0.9, ease: "easeInOut" }}
            />

            {/* 3. Food Cart Sketched into Existence */}
            <motion.path
              d="M115 124 L245 124 L238 110 L122 110 Z M122 124 L122 175 M238 124 L238 175 M118 152 L242 152 L242 178 L118 178 Z"
              fill="#D96E2B"
              fillOpacity="0.2"
              stroke="#2B241E"
              strokeWidth="2.4"
              strokeLinejoin="round"
              initial={{ pathLength: shouldReduceMotion ? 1 : 0, fillOpacity: 0 }}
              animate={{ pathLength: 1, fillOpacity: 0.2 }}
              transition={{ delay: 1.5, duration: 0.9, ease: "easeInOut" }}
            />
            <motion.circle
              cx="144"
              cy="184"
              r="10"
              fill="#F3EAD6"
              stroke="#2B241E"
              strokeWidth="2.2"
              initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 2.0, duration: 0.4 }}
            />
            <motion.circle
              cx="216"
              cy="184"
              r="10"
              fill="#F3EAD6"
              stroke="#2B241E"
              strokeWidth="2.2"
              initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 2.1, duration: 0.4 }}
            />
          </svg>

          {/* Hand-Drawn Brand Logo & Tagline */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.6 }}
          >
            <h1 className="font-sketch text-5xl font-bold tracking-wide text-[#2B241E] sm:text-7xl">
              DIL VICH <span className="text-[#C64B39] underline decoration-[#D89A2B] decoration-wavy">KITCHEN</span>
            </h1>
            <p className="font-hand mt-2 text-2xl font-bold text-[#D96E2B] sm:text-3xl">
              &ldquo;Garam Garam, Fresh Fresh!&rdquo;
            </p>
          </motion.div>

          <button
            type="button"
            onClick={handleSkip}
            className="sketch-pill mt-7 bg-[#F3EAD6] px-5 py-2 font-hand text-sm font-bold text-[#2B241E] transition hover:bg-[#D89A2B]/30 focus:outline-none focus:ring-2 focus:ring-[#2B241E]"
          >
            Open Storybook →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
