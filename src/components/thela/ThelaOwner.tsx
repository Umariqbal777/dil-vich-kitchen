"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SketchHand } from "./SketchArm";

interface ThelaOwnerProps {
  onInteract?: () => void;
  isCooking?: boolean;
  externalSpeech?: string | null;
  externalReaction?: "idle" | "laugh" | "prepare" | "proud";
}

const OWNER_GREETINGS = [
  "Namaste! Garam Garam, Fresh Fresh!",
  "Masala Omelette ya Cheese Maggi?",
  "Ek plate special bhurji lagaaun?",
  "Swagat hai Dil Vich Kitchen par!",
];

export default function ThelaOwner({
  onInteract,
  isCooking = false,
  externalSpeech = null,
  externalReaction = "idle",
}: ThelaOwnerProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isBlinking, setIsBlinking] = useState(false);
  const [isWaving, setIsWaving] = useState(false);
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [showBubble, setShowBubble] = useState(false);
  const waveTimerRef = useRef<number | null>(null);
  const bubbleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = window.setInterval(() => {
      setIsBlinking(true);
      window.setTimeout(() => setIsBlinking(false), 150);
    }, 3600);
    return () => window.clearInterval(interval);
  }, [shouldReduceMotion]);

  useEffect(() => {
    return () => {
      if (waveTimerRef.current !== null) window.clearTimeout(waveTimerRef.current);
      if (bubbleTimerRef.current !== null) window.clearTimeout(bubbleTimerRef.current);
    };
  }, []);

  const handleClick = () => {
    if (waveTimerRef.current !== null) window.clearTimeout(waveTimerRef.current);
    if (bubbleTimerRef.current !== null) window.clearTimeout(bubbleTimerRef.current);

    setIsWaving(true);
    setShowBubble(true);
    setGreetingIndex((prev) => (prev + 1) % OWNER_GREETINGS.length);
    onInteract?.();

    waveTimerRef.current = window.setTimeout(() => setIsWaving(false), 2400);
    bubbleTimerRef.current = window.setTimeout(() => setShowBubble(false), 3200);
  };

  const activeSpeech = externalSpeech ?? (showBubble ? OWNER_GREETINGS[greetingIndex] : null);
  const isLaughing = externalReaction === "laugh";
  const isPreparing = externalReaction === "prepare";
  const isProud = externalReaction === "proud";

  return (
    <g
      onClick={handleClick}
      className="cursor-pointer outline-none focus:outline-none"
      role="button"
      tabIndex={0}
      aria-label="Hand-drawn middle-aged thela owner with distinctive white hair and thick white moustache. Click to wave."
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      filter="url(#pencil-wobble)"
    >
      {/* Hand-drawn Speech Bubble */}
      {activeSpeech && (
        <motion.g
          initial={{ opacity: 0, y: 8, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
        >
          <path
            d="M280 152 Q400 144 520 152 Q526 170 520 186 Q415 190 404 188 L398 198 L390 188 Q284 190 280 186 Q274 170 280 152 Z"
            fill="#FBF6EB"
            stroke="#2B241E"
            strokeWidth="2.2"
          />
          <text
            x="400"
            y="173"
            textAnchor="middle"
            fill="#2B241E"
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-kalam), cursive"
          >
            {activeSpeech}
          </text>
        </motion.g>
      )}

      {/* Energetic Middle-Aged Posture (45–50 yrs) */}
      <motion.g
        transform="translate(0, 14)"
        animate={shouldReduceMotion ? {} : { y: [14, 12, 14] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Full-Length Dark Navy Trousers (visible below cart body on pavement) & Brown Shoes */}
        <rect x="372" y="344" width="24" height="120" rx="5" fill="#263547" stroke="#2B241E" strokeWidth="2.2" />
        <rect x="404" y="344" width="24" height="120" rx="5" fill="#263547" stroke="#2B241E" strokeWidth="2.2" />
        <ellipse cx="382" cy="466" rx="14" ry="5.5" fill="#4A3525" stroke="#2B241E" strokeWidth="2" />
        <ellipse cx="418" cy="466" rx="14" ry="5.5" fill="#4A3525" stroke="#2B241E" strokeWidth="2" />

        {/* Proper Button-Up Light Cream Shirt (Middle-Aged Indian Street Vendor) */}
        <path
          d="M358 280 C358 260, 442 260, 442 280 L446 352 L354 352 Z"
          fill="#FBF6EB"
          stroke="#2B241E"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Shirt Collar & Button Placket */}
        <path d="M385 264 L400 284 L415 264" fill="#F3EAD6" stroke="#2B241E" strokeWidth="1.9" strokeLinejoin="round" />
        <line x1="400" y1="284" x2="400" y2="352" stroke="#2B241E" strokeWidth="1.6" />
        <circle cx="400" cy="296" r="2" fill="#2B241E" />
        <circle cx="400" cy="314" r="2" fill="#2B241E" />
        <circle cx="400" cy="332" r="2" fill="#2B241E" />
        {/* Chest Pocket */}
        <path d="M412 296 L432 296 L432 316 Q422 320 412 316 Z" fill="#F3EAD6" stroke="#2B241E" strokeWidth="1.5" />
        {/* Belt & Buckle */}
        <rect x="358" y="345" width="84" height="8" rx="2" fill="#4A3525" stroke="#2B241E" strokeWidth="1.6" />
        <rect x="394" y="344" width="12" height="10" rx="1.5" fill="#D89A2B" stroke="#2B241E" strokeWidth="1.4" />

        {/* Neck & Middle-Aged Face (strong jawline, minimal wrinkles) */}
        <rect x="390" y="253" width="20" height="16" rx="6" fill="#D99B6B" stroke="#2B241E" strokeWidth="1.6" />
        <path
          d="M376 226 C376 206, 424 206, 424 226 L423 240 C422 254, 412 260, 400 260 C388 260, 378 254, 377 240 Z"
          fill="#E5AD7E"
          stroke="#2B241E"
          strokeWidth="2.2"
        />

        {/* Ears */}
        <circle cx="374" cy="233" r="5" fill="#D99B6B" stroke="#2B241E" strokeWidth="1.8" />
        <circle cx="426" cy="233" r="5" fill="#D99B6B" stroke="#2B241E" strokeWidth="1.8" />

        {/* Distinctive Full Middle-Aged White Hair (Neatly side-parted, energetic volume) */}
        <path
          d="M373 229 C370 205, 382 191, 402 192 C421 192, 431 205, 427 229 C425 215, 418 208, 404 207 C394 207, 386 212, 379 216 C376 220, 374 224, 373 229 Z"
          fill="#FFFFFF"
          stroke="#2B241E"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Subtle hair part line */}
        <path d="M388 197 Q395 202 403 204" stroke="#2B241E" strokeWidth="1.3" opacity="0.45" fill="none" />

        {/* Dark-to-Salt-and-Pepper/White Eyebrows (Clean, no forehead wrinkles) */}
        <path d="M383 220 Q390 216 396 220" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        <path d="M404 220 Q410 216 417 220" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" fill="none" />

        {/* Bright Friendly Blinking Eyes */}
        {isBlinking ? (
          <>
            <path d="M385 228 Q390 231 395 228" stroke="#2B241E" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            <path d="M405 228 Q410 231 415 228" stroke="#2B241E" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="390" cy="228" r="3" fill="#2B241E" />
            <circle cx="391" cy="227" r="0.9" fill="#FFFFFF" />
            <circle cx="410" cy="228" r="3" fill="#2B241E" />
            <circle cx="411" cy="227" r="0.9" fill="#FFFFFF" />
          </>
        )}

        {/* Nose & Warm Energetic Smile */}
        <path d="M400 228 Q403 236 398 238" stroke="#2B241E" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <path
          d={isWaving || isLaughing ? "M389 246 Q400 258 411 246" : "M391 247 Q400 253 409 247"}
          stroke="#2B241E"
          strokeWidth="2.1"
          fill={isWaving || isLaughing ? "#E9967A" : "none"}
          strokeLinecap="round"
        />

        {/* Thick, Prominent White Moustache */}
        <path
          d="M400 240 C392 237, 379 240, 374 248 C381 252, 393 250, 400 245 C407 250, 419 252, 426 248 C421 240, 408 237, 400 240 Z"
          fill="#FFFFFF"
          stroke="#2B241E"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />

        {/* Left Arm with Spatula (pivots cleanly at shoulder 358,282) */}
        <g transform="translate(358, 282)">
          <motion.g
            style={{ transformOrigin: "0px 0px", transformBox: "view-box" }}
            animate={
              shouldReduceMotion
                ? {}
                : isCooking
                  ? { rotate: [0, -10, 5, -8, 0] }
                  : { rotate: [0, -4, 0] }
            }
            transition={{ duration: isCooking ? 0.9 : 2.6, repeat: Infinity }}
          >
            {/* Tapered Forearm with Ink Outline */}
            <path
              d="M-14 22 C-17 34, -14 45, -11 52 L-3 51 C-5 44, -6 34, -4 22 Z"
              fill="#E5AD7E"
              stroke="#2B241E"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Rolled Shirt Sleeve & Cuff with Ink Outline */}
            <path
              d="M2 -6 C-8 -4, -15 8, -17 20 L-2 22 C0 12, 4 4, 6 -2 Z"
              fill="#FBF6EB"
              stroke="#2B241E"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <rect
              x="-18"
              y="18"
              width="17"
              height="6"
              rx="2"
              transform="rotate(6 -9 21)"
              fill="#F3EAD6"
              stroke="#2B241E"
              strokeWidth="1.8"
            />
            {/* Spatula behind gripping fingers */}
            <line x1="-11" y1="54" x2="-38" y2="70" stroke="#2B241E" strokeWidth="2.6" strokeLinecap="round" />
            <rect x="-48" y="67" width="12" height="7" rx="1.5" transform="rotate(-25 -42 70)" fill="#94A3B8" stroke="#2B241E" strokeWidth="1.4" />
            {/* Realistic Hand Gripping Spatula */}
            <SketchHand x={-7} y={50} side="left" pose="grip" skinColor="#E5AD7E" rotate={22} scale={1.12} />
          </motion.g>
        </g>

        {/* Right Arm (Articulated Shoulder + Elbow for Natural "Hii!" Wave & Reactions) */}
        <g transform="translate(442, 282)">
          <motion.g
            style={{ transformOrigin: "0px 0px", transformBox: "view-box" }}
            animate={
              shouldReduceMotion
                ? {}
                : isWaving
                  ? { rotate: -95 }
                  : isProud
                    ? { rotate: -78 }
                    : isLaughing
                      ? { rotate: [-26, -42, -26] }
                      : isPreparing
                        ? { rotate: [-18, -36, -18] }
                        : { rotate: [0, 4, 0] }
            }
            transition={
              isWaving || isProud
                ? { duration: 0.32, ease: "easeOut" }
                : { duration: isLaughing ? 0.9 : isPreparing ? 0.9 : 3, repeat: Infinity, ease: "easeInOut" }
            }
          >
            {/* Rolled Shirt Sleeve & Cuff with Ink Outline */}
            <path
              d="M-2 -6 C8 -4, 15 8, 17 19 L2 21 C0 11, -4 4, -6 -2 Z"
              fill="#FBF6EB"
              stroke="#2B241E"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <rect
              x="1"
              y="17"
              width="17"
              height="6"
              rx="2"
              transform="rotate(-6 9 20)"
              fill="#F3EAD6"
              stroke="#2B241E"
              strokeWidth="1.8"
            />

            {/* Elbow Pivot (Forearm + Realistic Hand) */}
            <g transform="translate(10, 22)">
              <motion.g
                style={{ transformOrigin: "0px 0px", transformBox: "view-box" }}
                animate={
                  shouldReduceMotion
                    ? {}
                    : isWaving
                      ? { rotate: [-40, -76, -34, -76, -40] }
                      : isProud
                        ? { rotate: -48 }
                        : isLaughing
                          ? { rotate: [-28, -46, -28] }
                          : isPreparing
                            ? { rotate: [-24, -44, -24] }
                            : { rotate: 0 }
                }
                transition={
                  isWaving
                    ? { duration: 1.05, repeat: Infinity, ease: "easeInOut" }
                    : isProud
                      ? { duration: 0.35, ease: "easeOut" }
                      : { duration: isLaughing || isPreparing ? 0.9 : 0.35, repeat: isLaughing || isPreparing ? Infinity : 0, ease: "easeInOut" }
                }
              >
                {/* Tapered Forearm with Ink Outline */}
                <path
                  d="M-4.5 0 C-3.5 9, -3 17, -2 23 L6 23 C6.5 16, 6.5 9, 5.5 0 Z"
                  fill="#E5AD7E"
                  stroke="#2B241E"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                {/* Realistic Open Waving / Relaxed Hand */}
                <SketchHand
                  x={2}
                  y={22.5}
                  side="right"
                  pose={isWaving || isProud ? "open" : "relaxed"}
                  skinColor="#E5AD7E"
                  rotate={-6}
                  scale={1.15}
                />
              </motion.g>
            </g>
          </motion.g>
        </g>
      </motion.g>
    </g>
  );
}
