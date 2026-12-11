"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";
import { BookOpen, Pause, Play, RotateCcw, UtensilsCrossed, ZoomIn, ZoomOut } from "lucide-react";
import SketchFilters from "@/components/storybook/SketchFilters";
import BackgroundTree from "./BackgroundTree";
import ThelaOwner from "./ThelaOwner";
import WhiteDog from "./WhiteDog";
import CookingStation from "./CookingStation";
import { StoryActorsLayer, useStoryController } from "./stories/StoryController";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedThelaProps {
  onOpenMenu: () => void;
  introDone?: boolean;
}

export default function AnimatedThela({ onOpenMenu, introDone = true }: AnimatedThelaProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const cameraGroupRef = useRef<SVGGElement>(null);
  const dogGroupRef = useRef<SVGGElement>(null);

  const [isZoomed, setIsZoomed] = useState(false);
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const [manualCaption, setManualCaption] = useState<string | null>(null);

  const {
    state,
    girlRef,
    piyushRef,
    dogMoveRef,
    narendraRef,
    counterPlateRef,
    udayRef,
    gauravRef,
    umarRef,
    birdRef,
    splatRef,
    henRef,
    playSequence,
    togglePause,
    stopAll,
  } = useStoryController({
    shouldReduceMotion,
    isHeroVisible,
    autoStart: introDone,
  });

  const sceneCaption = manualCaption ?? state.caption;
  const setSceneCaption = (msg: string) => {
    setManualCaption(msg);
    window.setTimeout(() => {
      setManualCaption((curr) => (curr === msg ? null : curr));
    }, 3000);
  };

  useEffect(() => {
    if (!sectionRef.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsHeroVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // GSAP ScrollTrigger: gentle camera reveal & dog trotting into place
  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (cameraGroupRef.current) {
        gsap.fromTo(
          cameraGroupRef.current,
          { scale: 0.96, transformOrigin: "50% 60%" },
          {
            scale: 1.03,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              end: "bottom 20%",
              scrub: 1.2,
            },
          }
        );
      }

      if (dogGroupRef.current) {
        gsap.fromTo(
          dogGroupRef.current,
          { x: 45, opacity: 0.4 },
          {
            x: 0,
            opacity: 1,
            duration: 1.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  return (
    <section
      ref={sectionRef}
      id="thela-scene"
      className="relative py-6 sm:py-10"
      aria-label="Scene 2 to 4: The Hand-Drawn Roadside Thela World"
    >
      <div className="mx-auto max-w-6xl px-3 sm:px-6">
        {/* Hand-Drawn Sketchbook Page Frame */}
        <div className="sketch-box relative overflow-hidden bg-[#FBF6EB] p-2 sm:p-4">
          <motion.div
            animate={{ scale: isZoomed ? 1.12 : 1 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: "easeOut" }}
            className="origin-center"
          >
            <svg
              viewBox="0 0 800 520"
              className="h-auto w-full select-none"
              role="img"
              aria-label="Hand-drawn watercolor and ink illustration of Dil Vich Kitchen food cart under a giant tree with the middle-aged owner and his white dog"
            >
              <SketchFilters />

              <g ref={cameraGroupRef}>
                {/* Soft Watercolor Paper Sky Wash */}
                <rect x="0" y="0" width="800" height="438" fill="#FBF6EB" />
                <ellipse
                  cx="400"
                  cy="210"
                  rx="360"
                  ry="180"
                  fill="#F3EAD6"
                  filter="url(#watercolor-wash)"
                />
                <ellipse
                  cx="610"
                  cy="110"
                  rx="130"
                  ry="75"
                  fill="#D89A2B"
                  opacity="0.14"
                  filter="url(#watercolor-wash)"
                />

                {/* Hand-Drawn Clouds & Sun/Moon Doodles */}
                <path
                  d="M75 90 Q90 74 110 84 Q128 70 144 86 Q158 84 158 98 Q115 104 75 98 Z"
                  fill="#FFFFFF"
                  stroke="#2B241E"
                  strokeWidth="1.6"
                  opacity="0.7"
                />
                <path
                  d="M655 75 Q672 58 694 70 Q714 58 728 76 Q690 84 655 78 Z"
                  fill="#FFFFFF"
                  stroke="#2B241E"
                  strokeWidth="1.6"
                  opacity="0.7"
                />

                {/* Distant Hand-Sketched Roadside Rooftops */}
                <path
                  d="M0 360 L65 360 L65 335 L110 335 L110 438 L0 438 Z"
                  fill="#EAE0C8"
                  stroke="#2B241E"
                  strokeWidth="1.6"
                  opacity="0.5"
                />
                <path
                  d="M685 438 L685 330 L740 315 L800 335 L800 438 Z"
                  fill="#EAE0C8"
                  stroke="#2B241E"
                  strokeWidth="1.6"
                  opacity="0.5"
                />

                {/* Hand-Sketched Indian Roadside Pavement & Natural Surroundings */}
                <path
                  d="M0 438 Q400 433 800 438 L800 520 L0 520 Z"
                  fill="#E5DAC3"
                  stroke="#2B241E"
                  strokeWidth="2.4"
                />
                {/* Curbstone & Subtle Grass Tufts / Pebbles */}
                <path d="M0 444 Q400 440 800 444" stroke="#5A4D41" strokeWidth="1.3" fill="none" opacity="0.55" />
                <path d="M52 440 L48 432 M55 440 L56 430 M58 440 L63 433" stroke="#4F6D4A" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M742 440 L738 432 M745 440 L746 430 M748 440 L753 433" stroke="#4F6D4A" strokeWidth="1.6" strokeLinecap="round" />
                <ellipse cx="95" cy="462" rx="4" ry="2" fill="#B68B65" opacity="0.55" />
                <ellipse cx="725" cy="472" rx="5" ry="2.2" fill="#B68B65" opacity="0.55" />
                <path
                  d="M35 496 Q400 492 765 496"
                  stroke="#5A4D41"
                  strokeWidth="2.2"
                  strokeDasharray="24 18"
                  fill="none"
                  opacity="0.65"
                />

                {/* 1. GIANT TREE DIRECTLY BEHIND THE THELA */}
                <BackgroundTree />

                {/* 2. MIDDLE-AGED WHITE-HAIRED, WHITE-MOUSTACHED OWNER */}
                <ThelaOwner
                  isCooking
                  externalSpeech={state.ownerSpeech}
                  externalReaction={state.ownerReaction}
                  onInteract={() =>
                    setSceneCaption("The owner waves warmly: 'Garam Garam, Fresh Fresh!'")
                  }
                />

                {/* 3. ENHANCED TRADITIONAL METAL ROADSIDE FOOD CART */}
                <g filter="url(#pencil-wobble)">
                  {/* Pencil Hatch Shadow */}
                  <ellipse cx="395" cy="480" rx="220" ry="12" fill="url(#pencil-hatch)" />

                  {/* Dark Tarpaulin Shade Above the Shop */}
                  <path
                    d="M158 176 L622 176 L604 146 L176 146 Z"
                    fill="#3B3530"
                    stroke="#2B241E"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                    opacity="0.92"
                  />
                  {/* Rope ties holding tarpaulin */}
                  <line x1="176" y1="146" x2="150" y2="178" stroke="#2B241E" strokeWidth="1.5" strokeDasharray="3 2" />
                  <line x1="604" y1="146" x2="630" y2="178" stroke="#2B241E" strokeWidth="1.5" strokeDasharray="3 2" />

                  {/* Metal Frame Support Poles */}
                  <rect x="195" y="212" width="10" height="148" fill="#64748B" stroke="#2B241E" strokeWidth="2.2" />
                  <rect x="575" y="212" width="10" height="148" fill="#64748B" stroke="#2B241E" strokeWidth="2.2" />

                  {/* Blue Canopy Over the Cart (with subtle breeze sway) */}
                  <motion.g
                    animate={shouldReduceMotion ? {} : { y: [0, -1.2, 0] }}
                    transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <path
                      d="M168 214 L612 214 L596 174 L184 174 Z"
                      fill="#3B6E9C"
                      stroke="#2B241E"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                    {/* Scalloped Blue Canopy Valance */}
                    <path
                      d="M168 214 Q190 223 212 214 Q234 223 256 214 Q278 223 300 214 Q322 223 344 214 Q366 223 388 214 Q410 223 432 214 Q454 223 476 214 Q498 223 520 214 Q542 223 564 214 Q588 223 612 214"
                      fill="#2B557A"
                      stroke="#2B241E"
                      strokeWidth="2"
                    />
                  </motion.g>

                  {/* Hanging Signboard Above the Serving Counter */}
                  <line x1="305" y1="176" x2="305" y2="184" stroke="#2B241E" strokeWidth="2" />
                  <line x1="475" y1="176" x2="475" y2="184" stroke="#2B241E" strokeWidth="2" />
                  <rect
                    x="275"
                    y="182"
                    width="230"
                    height="32"
                    rx="6"
                    fill="#FBF6EB"
                    stroke="#2B241E"
                    strokeWidth="2.3"
                  />
                  <text
                    x="390"
                    y="198"
                    textAnchor="middle"
                    fill="#2B241E"
                    fontSize="14.5"
                    fontWeight="700"
                    fontFamily="var(--font-caveat), cursive"
                    letterSpacing="1"
                  >
                    DIL VICH KITCHEN
                  </text>
                  <text
                    x="390"
                    y="209"
                    textAnchor="middle"
                    fill="#C64B39"
                    fontSize="8.5"
                    fontWeight="700"
                    fontFamily="var(--font-kalam), cursive"
                  >
                    BOILED EGG • OMELETTE • MAGGI
                  </text>

                  {/* Hanging Maggi Packets & Utensil Ladles */}
                  {[218, 240, 262].map((px, idx) => (
                    <g key={idx}>
                      <line x1={px + 9} y1="214" x2={px + 9} y2="223" stroke="#2B241E" strokeWidth="1.5" />
                      <rect
                        x={px}
                        y="223"
                        width="18"
                        height="24"
                        rx="2"
                        fill="#D89A2B"
                        stroke="#2B241E"
                        strokeWidth="1.6"
                      />
                      <rect x={px + 2} y="229" width="14" height="6" fill="#C64B39" />
                    </g>
                  ))}
                  {/* Hanging Steel Ladle & Whisk */}
                  <line x1="538" y1="214" x2="538" y2="246" stroke="#2B241E" strokeWidth="2" />
                  <circle cx="538" cy="250" r="5" fill="#CBD5E1" stroke="#2B241E" strokeWidth="1.6" />
                  <line x1="556" y1="214" x2="556" y2="244" stroke="#2B241E" strokeWidth="2" />
                  <ellipse cx="556" cy="249" rx="4" ry="6" fill="none" stroke="#2B241E" strokeWidth="1.5" />

                  {/* Interactive Cooking Station */}
                  <CookingStation onSizzle={(msg) => setSceneCaption(msg)} />

                  {/* Sauce Bottles & Spice Dabba */}
                  <rect x="206" y="330" width="9" height="28" rx="3" fill="#C64B39" stroke="#2B241E" strokeWidth="1.5" />
                  <rect x="218" y="333" width="9" height="25" rx="3" fill="#4F6D4A" stroke="#2B241E" strokeWidth="1.5" />
                  <rect x="334" y="346" width="22" height="12" rx="2" fill="#CBD5E1" stroke="#2B241E" strokeWidth="1.5" />

                  {/* Stacked Plates & Extra Egg Tray */}
                  <ellipse cx="570" cy="356" rx="14" ry="4" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.4" />
                  <ellipse cx="570" cy="352" rx="14" ry="4" fill="#FBF6EB" stroke="#2B241E" strokeWidth="1.4" />
                  <ellipse cx="570" cy="348" rx="14" ry="4" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.4" />

                  {/* Metal Serving Countertop */}
                  <rect x="184" y="358" width="412" height="14" rx="3" fill="#CBD5E1" stroke="#2B241E" strokeWidth="2.4" />
                  <line x1="190" y1="363" x2="590" y2="363" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.7" />

                  {/* Traditional Metal Roadside Food Cart Body */}
                  <rect x="196" y="372" width="388" height="78" rx="5" fill="#94A3B8" stroke="#2B241E" strokeWidth="2.4" />
                  {/* Metal panel seams & rivets */}
                  <line x1="394" y1="372" x2="394" y2="450" stroke="#2B241E" strokeWidth="1.8" />
                  <circle cx="204" cy="380" r="2" fill="#2B241E" />
                  <circle cx="576" cy="380" r="2" fill="#2B241E" />
                  <circle cx="204" cy="442" r="2" fill="#2B241E" />
                  <circle cx="576" cy="442" r="2" fill="#2B241E" />

                  {/* Large Front-Facing Black DIL VICH KITCHEN Signboard */}
                  <rect x="210" y="382" width="174" height="58" rx="5" fill="#2B241E" stroke="#D89A2B" strokeWidth="2.2" />
                  <text
                    x="297"
                    y="409"
                    textAnchor="middle"
                    fill="#FBF6EB"
                    fontSize="17"
                    fontWeight="700"
                    fontFamily="var(--font-caveat), cursive"
                    letterSpacing="1"
                  >
                    DIL VICH KITCHEN
                  </text>
                  <text
                    x="297"
                    y="428"
                    textAnchor="middle"
                    fill="#D89A2B"
                    fontSize="10.5"
                    fontWeight="700"
                    fontFamily="var(--font-kalam), cursive"
                  >
                    GARAM GARAM • FRESH FRESH!
                  </text>

                  {/* Illustrated Food Pictures on the Front of the Cart */}
                  <rect x="404" y="382" width="166" height="58" rx="5" fill="#FBF6EB" stroke="#2B241E" strokeWidth="2" />
                  {/* Pic 1: Boiled Eggs */}
                  <circle cx="434" cy="411" r="18" fill="#F3EAD6" stroke="#2B241E" strokeWidth="1.4" />
                  <ellipse cx="429" cy="411" rx="5" ry="7" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.3" />
                  <ellipse cx="439" cy="411" rx="5" ry="7" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.3" />
                  <circle cx="429" cy="412" r="2.2" fill="#D89A2B" />
                  <circle cx="439" cy="412" r="2.2" fill="#D89A2B" />
                  {/* Pic 2: Golden Omelette */}
                  <circle cx="487" cy="411" r="18" fill="#F3EAD6" stroke="#2B241E" strokeWidth="1.4" />
                  <path d="M474 413 C474 402, 500 402, 500 413 C496 419, 478 419, 474 413 Z" fill="#D89A2B" stroke="#2B241E" strokeWidth="1.4" />
                  <circle cx="483" cy="411" r="1.4" fill="#C64B39" />
                  <circle cx="492" cy="412" r="1.4" fill="#4F6D4A" />
                  {/* Pic 3: Steaming Maggi Bowl */}
                  <circle cx="540" cy="411" r="18" fill="#F3EAD6" stroke="#2B241E" strokeWidth="1.4" />
                  <path d="M528 412 L552 412 C550 421, 530 421, 528 412 Z" fill="#C64B39" stroke="#2B241E" strokeWidth="1.3" />
                  <path d="M530 411 Q535 405 540 410 Q545 405 550 411" stroke="#D89A2B" strokeWidth="3" fill="none" strokeLinecap="round" />

                  {/* Small Wooden Table Beside the Cart */}
                  <g transform="translate(596, 424)">
                    <ellipse cx="22" cy="54" rx="22" ry="4.5" fill="url(#pencil-hatch)" />
                    <rect x="4" y="8" width="5" height="44" fill="#8C5A3C" stroke="#2B241E" strokeWidth="1.8" />
                    <rect x="35" y="8" width="5" height="44" fill="#8C5A3C" stroke="#2B241E" strokeWidth="1.8" />
                    <rect x="0" y="0" width="44" height="9" rx="2" fill="#B68B65" stroke="#2B241E" strokeWidth="2" />
                    {/* Small spice jar & plate on wooden table */}
                    <rect x="8" y="-12" width="10" height="12" rx="2" fill="#FBF6EB" stroke="#2B241E" strokeWidth="1.4" />
                    <ellipse cx="30" cy="-2" rx="9" ry="2.5" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.3" />
                  </g>

                  {/* Hanging Hand-Drawn MENU Board */}
                  <g
                    onClick={onOpenMenu}
                    className="cursor-pointer outline-none focus:outline-none"
                    role="button"
                    tabIndex={0}
                    aria-label="Hand-drawn Menu Board attached to the thela. Click to open."
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onOpenMenu();
                      }
                    }}
                  >
                    <motion.g
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.96 }}
                      style={{ transformOrigin: "612px 275px" }}
                    >
                      <rect
                        x="582"
                        y="246"
                        width="68"
                        height="64"
                        rx="8"
                        fill="#2B241E"
                        stroke="#D89A2B"
                        strokeWidth="2.8"
                      />
                      <text
                        x="616"
                        y="272"
                        textAnchor="middle"
                        fill="#FBF6EB"
                        fontSize="15"
                        fontWeight="700"
                        fontFamily="var(--font-caveat), cursive"
                      >
                        MENU
                      </text>
                      <line x1="595" y1="281" x2="637" y2="281" stroke="#D89A2B" strokeWidth="2" />
                      <text
                        x="616"
                        y="297"
                        textAnchor="middle"
                        fill="#D89A2B"
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="var(--font-kalam), cursive"
                      >
                        TAP HERE
                      </text>
                    </motion.g>
                  </g>

                  {/* Clearly Visible Bicycle-Style Spoked Wheels Beneath the Cart */}
                  <line x1="255" y1="450" x2="255" y2="458" stroke="#2B241E" strokeWidth="3.5" />
                  <line x1="525" y1="450" x2="525" y2="458" stroke="#2B241E" strokeWidth="3.5" />
                  {[255, 525].map((wx, idx) => (
                    <g key={idx}>
                      <circle cx={wx} cy="458" r="24" fill="none" stroke="#2B241E" strokeWidth="5.5" />
                      <circle cx={wx} cy="458" r="20" fill="none" stroke="#CBD5E1" strokeWidth="2.5" />
                      <line x1={wx - 19} y1="458" x2={wx + 19} y2="458" stroke="#5A4D41" strokeWidth="1.4" />
                      <line x1={wx} y1="439" x2={wx} y2="477" stroke="#5A4D41" strokeWidth="1.4" />
                      <line x1={wx - 13.5} y1="444.5" x2={wx + 13.5} y2="471.5" stroke="#5A4D41" strokeWidth="1.4" />
                      <line x1={wx - 13.5} y1="471.5" x2={wx + 13.5} y2="444.5" stroke="#5A4D41" strokeWidth="1.4" />
                      <circle cx={wx} cy="458" r="4.5" fill="#2B241E" stroke="#CBD5E1" strokeWidth="1.5" />
                    </g>
                  ))}
                </g>

                {/* 4. THE WHITE DOG (Trots into scene via GSAP ScrollTrigger & reacts in Story 1) */}
                <g ref={dogGroupRef}>
                  <g ref={dogMoveRef}>
                    <WhiteDog
                      storyPose={state.dogPose}
                      storySpeech={state.dogSpeech}
                      facingLeft={state.dogFacingLeft}
                      onInteract={() =>
                        setSceneCaption("Sheru the white dog wags his tail happily! 🐾")
                      }
                    />
                  </g>
                </g>

                {/* 5. ANIMATED STORY CHARACTERS & PROPS */}
                <StoryActorsLayer
                  state={state}
                  girlRef={girlRef}
                  piyushRef={piyushRef}
                  narendraRef={narendraRef}
                  counterPlateRef={counterPlateRef}
                  udayRef={udayRef}
                  gauravRef={gauravRef}
                  umarRef={umarRef}
                  birdRef={birdRef}
                  splatRef={splatRef}
                  henRef={henRef}
                />
              </g>
            </svg>
          </motion.div>
        </div>

        {/* Storybook Controls & Episode Selector */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="sketch-pill inline-flex items-center gap-2 bg-[#F3EAD6] px-4 py-1.5 font-hand text-xs font-bold text-[#2B241E] sm:text-sm">
            <BookOpen className="h-4 w-4 text-[#C64B39]" />
            <span>{sceneCaption}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => playSequence("story1")}
              className={`sketch-pill inline-flex items-center gap-1 px-3 py-1.5 font-hand text-xs font-bold transition ${
                state.activeEpisode === "story1"
                  ? "bg-[#C64B39] text-[#FBF6EB]"
                  : "bg-[#FBF6EB] text-[#2B241E] hover:bg-[#F3EAD6]"
              }`}
            >
              <Play className="h-3 w-3" /> 1. Girl &amp; Piyush
            </button>

            <button
              type="button"
              onClick={() => playSequence("story2")}
              className={`sketch-pill inline-flex items-center gap-1 px-3 py-1.5 font-hand text-xs font-bold transition ${
                state.activeEpisode === "story2"
                  ? "bg-[#4F6D4A] text-[#FBF6EB]"
                  : "bg-[#FBF6EB] text-[#2B241E] hover:bg-[#F3EAD6]"
              }`}
            >
              <Play className="h-3 w-3" /> 2. Narendra (4 Eggs)
            </button>

            <button
              type="button"
              onClick={() => playSequence("story3")}
              className={`sketch-pill inline-flex items-center gap-1 px-3 py-1.5 font-hand text-xs font-bold transition ${
                state.activeEpisode === "story3"
                  ? "bg-[#D96E2B] text-[#FBF6EB]"
                  : "bg-[#FBF6EB] text-[#2B241E] hover:bg-[#F3EAD6]"
              }`}
            >
              <Play className="h-3 w-3" /> 3. Uday&apos;s Reel
            </button>

            <button
              type="button"
              onClick={() => playSequence("story4")}
              className={`sketch-pill inline-flex items-center gap-1 px-3 py-1.5 font-hand text-xs font-bold transition ${
                state.activeEpisode === "story4"
                  ? "bg-[#C64B39] text-[#FBF6EB]"
                  : "bg-[#FBF6EB] text-[#2B241E] hover:bg-[#F3EAD6]"
              }`}
            >
              <Play className="h-3 w-3" /> 4. Gaurav&apos;s Sauce
            </button>

            <button
              type="button"
              onClick={() => playSequence("story5")}
              className={`sketch-pill inline-flex items-center gap-1 px-3 py-1.5 font-hand text-xs font-bold transition ${
                state.activeEpisode === "story5"
                  ? "bg-[#4F6D4A] text-[#FBF6EB]"
                  : "bg-[#FBF6EB] text-[#2B241E] hover:bg-[#F3EAD6]"
              }`}
            >
              <Play className="h-3 w-3" /> 5. Umar &amp; Bird
            </button>

            <button
              type="button"
              onClick={() => playSequence("story6")}
              className={`sketch-pill inline-flex items-center gap-1 px-3 py-1.5 font-hand text-xs font-bold transition ${
                state.activeEpisode === "story6"
                  ? "bg-[#D89A2B] text-[#2B241E]"
                  : "bg-[#FBF6EB] text-[#2B241E] hover:bg-[#F3EAD6]"
              }`}
            >
              <Play className="h-3 w-3" /> 6. Hen&apos;s Omelette
            </button>

            {state.activeEpisode !== "idle" && (
              <button
                type="button"
                onClick={togglePause}
                className="sketch-pill inline-flex items-center gap-1 bg-[#FBF6EB] px-3 py-1.5 font-hand text-xs font-bold text-[#2B241E] transition hover:bg-[#F3EAD6]"
              >
                {state.isPaused ? (
                  <>
                    <Play className="h-3 w-3" /> Resume
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3" /> Pause
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => (state.activeEpisode !== "idle" ? stopAll() : playSequence("all"))}
              className="sketch-pill inline-flex items-center gap-1 bg-[#F3EAD6] px-3 py-1.5 font-hand text-xs font-bold text-[#2B241E] transition hover:bg-[#E5DAC3]"
            >
              <RotateCcw className="h-3 w-3" />
              {state.activeEpisode !== "idle" ? "Idle" : "Watch All Stories"}
            </button>

            <button
              type="button"
              onClick={() => setIsZoomed((z) => !z)}
              aria-pressed={isZoomed}
              className="sketch-pill inline-flex items-center gap-1.5 bg-[#FBF6EB] px-3.5 py-1.5 font-hand text-xs font-bold text-[#2B241E] transition hover:bg-[#F3EAD6]"
            >
              {isZoomed ? (
                <>
                  <ZoomOut className="h-3.5 w-3.5" /> Full Page
                </>
              ) : (
                <>
                  <ZoomIn className="h-3.5 w-3.5" /> Zoom Cart
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenMenu}
              className="sketch-pill inline-flex items-center gap-1.5 bg-[#D89A2B] px-4 py-1.5 font-hand text-xs font-bold text-[#2B241E] shadow-xs transition hover:bg-[#D96E2B] hover:text-[#FBF6EB]"
            >
              <UtensilsCrossed className="h-3.5 w-3.5" />
              Open Menu Board
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
