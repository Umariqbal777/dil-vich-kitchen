"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import GirlCharacter, { type GirlMode } from "./GirlCharacter";
import NarendraCharacter, { type NarendraMode } from "./NarendraCharacter";
import FourBoiledEggsPlate from "./FourBoiledEggsPlate";
import UdayCharacter, { type UdayMode } from "./UdayCharacter";
import TripodPhoneProp from "./TripodPhoneProp";
import GauravCharacter, { type GauravMode } from "./GauravCharacter";
import PiyushCharacter, { type PiyushMode } from "./PiyushCharacter";
import UmarCharacter, { type UmarMode } from "./UmarCharacter";
import BirdProp from "./BirdProp";
import HenCharacter, { type HenMode } from "./HenCharacter";
import OmeletteCookProp, { type OmeletteStage } from "./OmeletteCookProp";

export type ActiveEpisode =
  | "idle"
  | "story1"
  | "story2"
  | "story3"
  | "story4"
  | "story5"
  | "story6";

export interface StorySceneState {
  activeEpisode: ActiveEpisode;
  isPaused: boolean;
  caption: string;
  // Owner
  ownerSpeech: string | null;
  ownerReaction: "idle" | "laugh" | "prepare" | "proud";
  // White Dog
  dogPose: "idle" | "alert" | "barking" | "trotting";
  dogSpeech: string | null;
  dogFacingLeft: boolean;
  // Story 1: Girl & Piyush
  girlVisible: boolean;
  girlMode: GirlMode;
  girlFacing: "right" | "left";
  girlLookBack: boolean;
  girlSpeech: string | null;
  piyushVisible: boolean;
  piyushMode: PiyushMode;
  piyushFacing: "right" | "left";
  piyushLookBack: boolean;
  piyushSpeech: string | null;
  // Story 2: Narendra
  narendraVisible: boolean;
  narendraMode: NarendraMode;
  narendraHasPlate: boolean;
  narendraEggs: number;
  narendraSpeech: string | null;
  counterPlateVisible: boolean;
  // Story 3: Uday & Tripod
  udayVisible: boolean;
  udayMode: UdayMode;
  udaySpeech: string | null;
  tripodVisible: boolean;
  tripodUnfolded: boolean;
  tripodPhoneMounted: boolean;
  tripodRecording: boolean;
  tripodSeconds: number;
  // Story 4: Gaurav
  gauravVisible: boolean;
  gauravMode: GauravMode;
  gauravHasPlate: boolean;
  gauravHasBottle: boolean;
  gauravTiltingBottle: boolean;
  gauravSauceJet: boolean;
  gauravHasStain: boolean;
  gauravSpeech: string | null;
  // Story 5: Umar & Bird
  umarVisible: boolean;
  umarMode: UmarMode;
  umarFacing: "right" | "left";
  umarLookUp: boolean;
  umarLookBack: boolean;
  umarHasSplat: boolean;
  umarSpeech: string | null;
  birdVisible: boolean;
  splatFalling: boolean;
  // Story 6: Hen & Fresh Egg Omelette
  henVisible: boolean;
  henMode: HenMode;
  henFacing: "right" | "left";
  henSpeech: string | null;
  omeletteStage: OmeletteStage;
}

const INITIAL_STATE: StorySceneState = {
  activeEpisode: "idle",
  isPaused: false,
  caption: "Tap the owner, Sheru the white dog, the tree, the tawa, or pick an episode!",
  ownerSpeech: null,
  ownerReaction: "idle",
  dogPose: "idle",
  dogSpeech: null,
  dogFacingLeft: false,
  girlVisible: false,
  girlMode: "idle",
  girlFacing: "right",
  girlLookBack: false,
  girlSpeech: null,
  piyushVisible: false,
  piyushMode: "idle",
  piyushFacing: "right",
  piyushLookBack: false,
  piyushSpeech: null,
  narendraVisible: false,
  narendraMode: "idle",
  narendraHasPlate: false,
  narendraEggs: 4,
  narendraSpeech: null,
  counterPlateVisible: false,
  udayVisible: false,
  udayMode: "idle",
  udaySpeech: null,
  tripodVisible: false,
  tripodUnfolded: false,
  tripodPhoneMounted: false,
  tripodRecording: false,
  tripodSeconds: 0,
  gauravVisible: false,
  gauravMode: "idle",
  gauravHasPlate: false,
  gauravHasBottle: false,
  gauravTiltingBottle: false,
  gauravSauceJet: false,
  gauravHasStain: false,
  gauravSpeech: null,
  umarVisible: false,
  umarMode: "idle",
  umarFacing: "right",
  umarLookUp: false,
  umarLookBack: false,
  umarHasSplat: false,
  umarSpeech: null,
  birdVisible: false,
  splatFalling: false,
  henVisible: false,
  henMode: "idle",
  henFacing: "right",
  henSpeech: null,
  omeletteStage: "none",
};

interface UseStoryControllerOptions {
  shouldReduceMotion: boolean;
  isHeroVisible: boolean;
  autoStart?: boolean;
}

export function useStoryController({
  shouldReduceMotion,
  isHeroVisible,
  autoStart = true,
}: UseStoryControllerOptions) {
  const [state, setState] = useState<StorySceneState>(INITIAL_STATE);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const hasAutoPlayedRef = useRef(false);

  const girlRef = useRef<SVGGElement>(null);
  const piyushRef = useRef<SVGGElement>(null);
  const dogMoveRef = useRef<SVGGElement>(null);
  const narendraRef = useRef<SVGGElement>(null);
  const counterPlateRef = useRef<SVGGElement>(null);
  const udayRef = useRef<SVGGElement>(null);
  const gauravRef = useRef<SVGGElement>(null);
  const umarRef = useRef<SVGGElement>(null);
  const birdRef = useRef<SVGGElement>(null);
  const splatRef = useRef<SVGGElement>(null);
  const henRef = useRef<SVGGElement>(null);

  const stopAll = useCallback(() => {
    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }
    if (dogMoveRef.current) gsap.set(dogMoveRef.current, { x: 0 });
    setState(INITIAL_STATE);
  }, []);

  const togglePause = useCallback(() => {
    if (!timelineRef.current) return;
    const paused = !timelineRef.current.paused();
    timelineRef.current.paused(paused);
    setState((s) => ({ ...s, isPaused: paused }));
  }, []);

  const playSequence = useCallback(
    (mode: "all" | "story1" | "story2" | "story3" | "story4" | "story5" | "story6") => {
      if (timelineRef.current) {
        timelineRef.current.kill();
        timelineRef.current = null;
      }

      if (shouldReduceMotion) {
        if (mode === "story2") {
          if (narendraRef.current) gsap.set(narendraRef.current, { x: 130 });
          setState({
            ...INITIAL_STATE,
            activeEpisode: "story2",
            caption: "Story 2 (Reduced Motion): Narendra enjoys 4 boiled eggs!",
            narendraVisible: true,
            narendraHasPlate: true,
            narendraEggs: 4,
            narendraSpeech: "Chacha, 4 boiled egg dena!",
            ownerSpeech: "Zaroor! 4 garam boiled eggs!",
          });
        } else if (mode === "story3") {
          if (udayRef.current) gsap.set(udayRef.current, { x: 115 });
          setState({
            ...INITIAL_STATE,
            activeEpisode: "story3",
            caption: "Story 3 (Reduced Motion): Uday records a dance reel!",
            udayVisible: true,
            udayMode: "dancing",
            udaySpeech: "Reel mast bani! 🔥",
            tripodVisible: true,
            tripodUnfolded: true,
            tripodPhoneMounted: true,
            tripodRecording: true,
            tripodSeconds: 3,
          });
        } else if (mode === "story4") {
          if (gauravRef.current) gsap.set(gauravRef.current, { x: 140 });
          setState({
            ...INITIAL_STATE,
            activeEpisode: "story4",
            caption: "Story 4 (Reduced Motion): Gaurav's funny sauce spill!",
            gauravVisible: true,
            gauravMode: "surprised",
            gauravHasPlate: true,
            gauravHasBottle: true,
            gauravHasStain: true,
            gauravSpeech: "Arey yaar! Kapdon par gir gaya!",
            ownerSpeech: "Haha! Tissue lo bhai!",
          });
        } else if (mode === "story5") {
          if (umarRef.current) gsap.set(umarRef.current, { x: 135 });
          if (birdRef.current) gsap.set(birdRef.current, { x: 240, y: 110 });
          setState({
            ...INITIAL_STATE,
            activeEpisode: "story5",
            caption: "Story 5 (Reduced Motion): Umar's bird surprise!",
            umarVisible: true,
            umarMode: "shocked",
            umarHasSplat: true,
            umarSpeech: "AREY YAAR! YE KYA HO GAYA?!",
            birdVisible: true,
            ownerSpeech: "Haha! Bura din hai bhai!",
          });
        } else if (mode === "story6") {
          if (henRef.current) gsap.set(henRef.current, { x: 165 });
          setState({
            ...INITIAL_STATE,
            activeEpisode: "story6",
            caption: "Episode 6 (Reduced Motion): The hen's fresh egg omelette!",
            henVisible: true,
            henMode: "pleased",
            henSpeech: "Cluck! 🐔",
            omeletteStage: "plated",
            ownerSpeech: "Garam Garam, Fresh Fresh!",
            dogFacingLeft: true,
            dogSpeech: "👀",
          });
        } else {
          if (girlRef.current) gsap.set(girlRef.current, { x: 145 });
          if (piyushRef.current) gsap.set(piyushRef.current, { x: 102 });
          setState({
            ...INITIAL_STATE,
            activeEpisode: "story1",
            caption: "Story 1 (Reduced Motion): Girl & Piyush meet Sheru!",
            girlVisible: true,
            girlMode: "surprised",
            girlSpeech: "Eek! 😲",
            piyushVisible: true,
            piyushMode: "surprised",
            piyushSpeech: "Bhaago! 😱",
            dogPose: "barking",
            dogSpeech: "Woof! 🐾",
            dogFacingLeft: true,
          });
        }
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          timelineRef.current = null;
          setState(INITIAL_STATE);
        },
      });
      timelineRef.current = tl;

      const addStory1 = () => {
        tl.call(() => {
          if (girlRef.current) gsap.set(girlRef.current, { x: -45 });
          if (piyushRef.current) gsap.set(piyushRef.current, { x: -92 });
          if (dogMoveRef.current) gsap.set(dogMoveRef.current, { x: 0 });
          setState({
            ...INITIAL_STATE,
            activeEpisode: "story1",
            caption: "Story 1: The girl and Piyush walk toward the thela talking...",
            girlVisible: true,
            girlMode: "walking",
            girlFacing: "right",
            piyushVisible: true,
            piyushMode: "talking",
            piyushFacing: "right",
            piyushSpeech: "Chalo, garam Maggi khate hain!",
          });
        });

        if (girlRef.current && piyushRef.current) {
          tl.to(girlRef.current, { x: 145, duration: 2.3, ease: "power1.inOut" });
          tl.to(piyushRef.current, { x: 100, duration: 2.3, ease: "power1.inOut" }, "<");
        }

        tl.call(() => {
          setState((s) => ({
            ...s,
            girlMode: "idle",
            piyushMode: "idle",
            piyushSpeech: null,
            dogPose: "alert",
            dogFacingLeft: true,
            caption: "Sheru notices both of them and perks up his ears...",
          }));
        });
        tl.to({}, { duration: 0.55 });

        tl.call(() => {
          setState((s) => ({
            ...s,
            dogPose: "barking",
            dogSpeech: "Woof! Woof! 🐾",
            caption: "Sheru stands up and gives playful barks!",
          }));
        });
        tl.to({}, { duration: 0.85 });

        tl.call(() => {
          setState((s) => ({
            ...s,
            girlMode: "surprised",
            girlSpeech: "Eek! 😲",
            piyushMode: "surprised",
            piyushSpeech: "Arey baap re! 😱",
          }));
        });
        tl.to({}, { duration: 0.65 });

        tl.call(() => {
          setState((s) => ({
            ...s,
            girlMode: "running",
            girlFacing: "left",
            girlSpeech: "Bhaago! 😅",
            piyushMode: "running",
            piyushFacing: "left",
            piyushSpeech: "Wait for me!",
            dogPose: "trotting",
            caption: "Both the girl and Piyush turn and run away side by side!",
          }));
        });

        if (girlRef.current && piyushRef.current && dogMoveRef.current) {
          tl.to(girlRef.current, { x: 35, duration: 1.15, ease: "power1.in" }, "<");
          tl.to(piyushRef.current, { x: -10, duration: 1.15, ease: "power1.in" }, "<");
          tl.to(dogMoveRef.current, { x: -55, duration: 1.05, ease: "power1.out" }, "<0.15");
        }

        tl.call(() => {
          setState((s) => ({
            ...s,
            dogPose: "idle",
            dogSpeech: "🐾",
            girlLookBack: true,
            girlSpeech: "Hehe! 😲",
            piyushLookBack: true,
            piyushSpeech: null,
            ownerReaction: "laugh",
            ownerSpeech: "Haha! Sheru, shaant!",
            caption: "Sheru stops & wags his tail — the owner laughs warmly!",
          }));
        });
        tl.to({}, { duration: 1.05 });

        if (girlRef.current && piyushRef.current) {
          tl.to(girlRef.current, { x: -65, duration: 0.85, ease: "power1.in" });
          tl.to(piyushRef.current, { x: -110, duration: 0.85, ease: "power1.in" }, "<");
        }
        if (dogMoveRef.current) {
          tl.to(dogMoveRef.current, { x: 0, duration: 0.85, ease: "power1.out" }, "<");
        }

        tl.call(() => {
          setState((s) => ({
            ...s,
            girlVisible: false,
            piyushVisible: false,
            dogFacingLeft: false,
            dogSpeech: null,
            ownerReaction: "idle",
            ownerSpeech: null,
          }));
        });
      };

      const addStory2 = () => {
        tl.call(() => {
          if (narendraRef.current) gsap.set(narendraRef.current, { x: -65 });
          if (counterPlateRef.current) gsap.set(counterPlateRef.current, { x: 430 });
          setState({
            ...INITIAL_STATE,
            activeEpisode: "story2",
            caption: "Story 2: Narendra arrives at the thela...",
            narendraVisible: true,
            narendraMode: "walking",
          });
        });

        if (narendraRef.current) {
          tl.to(narendraRef.current, { x: 132, duration: 2.1, ease: "power1.inOut" });
        }

        tl.call(() => {
          setState((s) => ({
            ...s,
            narendraMode: "talking",
            narendraSpeech: "Chacha, 4 boiled egg dena!",
            caption: 'Narendra orders: "Chacha, 4 boiled egg dena!"',
          }));
        });
        tl.to({}, { duration: 1.9 });

        tl.call(() => {
          setState((s) => ({
            ...s,
            narendraMode: "receiving",
            narendraSpeech: null,
            ownerReaction: "prepare",
            ownerSpeech: "Zaroor! 4 garam boiled eggs!",
            counterPlateVisible: true,
            caption: "The owner prepares a plate of 4 fresh boiled eggs...",
          }));
        });
        tl.to({}, { duration: 0.9 });

        if (counterPlateRef.current) {
          tl.to(counterPlateRef.current, { x: 192, duration: 1.15, ease: "power2.inOut" });
        }

        tl.call(() => {
          setState((s) => ({
            ...s,
            counterPlateVisible: false,
            narendraHasPlate: true,
            narendraEggs: 4,
            narendraMode: "eating",
            ownerReaction: "proud",
            ownerSpeech: null,
            caption: "Narendra enjoys his 4 boiled eggs!",
          }));
        });
        tl.to({}, { duration: 0.85 });
        tl.call(() => setState((s) => ({ ...s, narendraEggs: 3 })));
        tl.to({}, { duration: 0.75 });
        tl.call(() =>
          setState((s) => ({
            ...s,
            narendraEggs: 2,
            narendraSpeech: "Wah! Kya baat hai!",
          }))
        );
        tl.to({}, { duration: 1.0 });
        tl.call(() => setState((s) => ({ ...s, narendraEggs: 1 })));
        tl.to({}, { duration: 0.75 });

        tl.call(() => {
          setState((s) => ({
            ...s,
            narendraEggs: 0,
            narendraMode: "walking",
            narendraHasPlate: false,
            narendraSpeech: null,
            ownerSpeech: "Shukriya! Phir aana!",
            caption: "Happy customer, proud owner!",
          }));
        });
        if (narendraRef.current) {
          tl.to(narendraRef.current, { x: -75, duration: 1.7, ease: "power1.in" });
        }
      };

      const addStory3 = () => {
        // Step 1: Uday walks in with smartphone & tripod
        tl.call(() => {
          if (udayRef.current) gsap.set(udayRef.current, { x: -65 });
          setState({
            ...INITIAL_STATE,
            activeEpisode: "story3",
            caption: "Story 3: Uday arrives with his smartphone and tripod!",
            udayVisible: true,
            udayMode: "walking-with-gear",
          });
        });

        if (udayRef.current) {
          tl.to(udayRef.current, { x: 148, duration: 2.0, ease: "power1.inOut" });
        }

        // Step 2: Sets up tripod & mounts smartphone
        tl.call(() => {
          setState((s) => ({
            ...s,
            udayMode: "setting-up",
            tripodVisible: true,
            tripodUnfolded: false,
            tripodPhoneMounted: false,
            caption: "Uday unfolds his tripod near the thela...",
          }));
        });
        tl.to({}, { duration: 0.7 });

        tl.call(() => {
          setState((s) => ({
            ...s,
            tripodUnfolded: true,
            tripodPhoneMounted: true,
            udaySpeech: "Angle set! Lights, camera...",
            caption: "He mounts his smartphone and checks the frame...",
          }));
        });
        tl.to({}, { duration: 1.1 });

        // Step 3 & 4: Moves into position, starts recording & dances!
        if (udayRef.current) {
          tl.to(udayRef.current, { x: 108, duration: 0.7, ease: "power1.out" });
        }
        tl.call(() => {
          setState((s) => ({
            ...s,
            udayMode: "dancing",
            udaySpeech: null,
            tripodRecording: true,
            tripodSeconds: 1,
            ownerReaction: "laugh",
            ownerSpeech: "Wah! Kya steps hai!",
            dogPose: "barking",
            dogFacingLeft: true,
            dogSpeech: "Woof! 🎶",
            caption: "REC 00:01 — Uday grooves in front of his mounted phone!",
          }));
        });
        tl.to({}, { duration: 1.0 });
        tl.call(() => setState((s) => ({ ...s, tripodSeconds: 2 })));
        tl.to({}, { duration: 1.0 });
        tl.call(() =>
          setState((s) => ({
            ...s,
            tripodSeconds: 3,
            ownerSpeech: null,
            dogSpeech: null,
            dogPose: "idle",
          }))
        );
        tl.to({}, { duration: 1.0 });
        tl.call(() => setState((s) => ({ ...s, tripodSeconds: 4 })));
        tl.to({}, { duration: 0.9 });

        // Step 5: Finishes dance, checks phone & celebrates
        if (udayRef.current) {
          tl.to(udayRef.current, { x: 152, duration: 0.7, ease: "power1.inOut" });
        }
        tl.call(() => {
          setState((s) => ({
            ...s,
            udayMode: "checking-phone",
            tripodRecording: false,
            caption: "Uday checks the recorded reel on his phone...",
          }));
        });
        tl.to({}, { duration: 1.0 });

        tl.call(() => {
          setState((s) => ({
            ...s,
            udayMode: "celebrating",
            udaySpeech: "Reel mast bani! 🔥",
            caption: "Uday celebrates his awesome Dil Vich Kitchen reel!",
          }));
        });
        tl.to({}, { duration: 1.3 });

        tl.call(() => {
          setState((s) => ({
            ...s,
            udayMode: "walking-with-gear",
            udaySpeech: null,
            tripodVisible: false,
            dogFacingLeft: false,
            ownerReaction: "idle",
          }));
        });
        if (udayRef.current) {
          tl.to(udayRef.current, { x: -75, duration: 1.7, ease: "power1.in" });
        }
      };

      const addStory4 = () => {
        // Step 1: Gaurav walks in & receives plate + picks up sauce bottle
        tl.call(() => {
          if (gauravRef.current) gsap.set(gauravRef.current, { x: -65 });
          setState({
            ...INITIAL_STATE,
            activeEpisode: "story4",
            caption: "Story 4: Gaurav walks up to the thela for a hot snack...",
            gauravVisible: true,
            gauravMode: "walking",
          });
        });

        if (gauravRef.current) {
          tl.to(gauravRef.current, { x: 138, duration: 2.0, ease: "power1.inOut" });
        }

        tl.call(() => {
          setState((s) => ({
            ...s,
            gauravMode: "receiving",
            gauravHasPlate: true,
            gauravHasBottle: true,
            ownerReaction: "prepare",
            ownerSpeech: "Lo Gaurav, garam plate!",
            caption: "Gaurav gets his plate and picks up the sauce bottle...",
          }));
        });
        tl.to({}, { duration: 1.2 });

        // Step 2: Squeezing sauce onto plate
        tl.call(() => {
          setState((s) => ({
            ...s,
            gauravMode: "squeezing",
            ownerReaction: "idle",
            ownerSpeech: null,
            caption: "Gaurav starts squeezing tomato sauce onto his plate...",
          }));
        });
        tl.to({}, { duration: 1.1 });

        // Step 3: Accident! Bottle tilts wrong way, sauce hits his shirt!
        tl.call(() => {
          setState((s) => ({
            ...s,
            gauravMode: "accident",
            gauravTiltingBottle: true,
            gauravSauceJet: true,
            caption: "Oops! He tilts the bottle the wrong way!",
          }));
        });
        tl.to({}, { duration: 0.45 });

        tl.call(() => {
          setState((s) => ({
            ...s,
            gauravSauceJet: false,
            gauravHasStain: true,
            gauravMode: "surprised",
            gauravSpeech: "Arey yaar! Kapdon par gir gaya!",
            caption: "Splash! Sauce lands right on Gaurav's shirt!",
          }));
        });
        tl.to({}, { duration: 1.8 });

        // Step 5: Owner laughs, dog looks curiously, Gaurav checks stained shirt
        tl.call(() => {
          setState((s) => ({
            ...s,
            gauravTiltingBottle: false,
            ownerReaction: "laugh",
            ownerSpeech: "Haha! Tissue lo bhai!",
            dogFacingLeft: true,
            dogPose: "alert",
            dogSpeech: "?",
            caption: "The owner laughs warmly while Sheru looks curiously!",
          }));
        });
        tl.to({}, { duration: 1.8 });

        tl.call(() => {
          setState((s) => ({
            ...s,
            gauravMode: "walking",
            gauravSpeech: null,
            ownerReaction: "idle",
            ownerSpeech: null,
            dogFacingLeft: false,
            dogPose: "idle",
            dogSpeech: null,
          }));
        });
        if (gauravRef.current) {
          tl.to(gauravRef.current, { x: -75, duration: 1.7, ease: "power1.in" });
        }
      };

      const addStory5 = () => {
        // Step 1: Umar walks in relaxed
        tl.call(() => {
          if (umarRef.current) gsap.set(umarRef.current, { x: -65 });
          if (birdRef.current) gsap.set(birdRef.current, { x: -45, y: 105 });
          if (splatRef.current) gsap.set(splatRef.current, { x: 135, y: 112 });
          setState({
            ...INITIAL_STATE,
            activeEpisode: "story5",
            caption: "Story 5: Umar casually strolls up to the thela...",
            umarVisible: true,
            umarMode: "walking",
            umarFacing: "right",
          });
        });

        if (umarRef.current) {
          tl.to(umarRef.current, { x: 135, duration: 2.0, ease: "power1.inOut" });
        }

        tl.call(() => {
          setState((s) => ({
            ...s,
            umarMode: "relaxed",
            birdVisible: true,
            caption: "Umar relaxes nearby while a small bird flies overhead...",
          }));
        });

        // Step 2 & 3: Bird flies over Umar & drops cartoon white splat!
        if (birdRef.current) {
          tl.to(birdRef.current, { x: 135, y: 105, duration: 1.2, ease: "none" });
        }
        tl.call(() => {
          setState((s) => ({
            ...s,
            splatFalling: true,
            caption: "Uh oh! A tiny white splat drops from the bird!",
          }));
        });

        if (birdRef.current && splatRef.current) {
          tl.to(birdRef.current, { x: 840, y: 85, duration: 2.2, ease: "none" });
          tl.to(splatRef.current, { y: 374, duration: 0.6, ease: "power2.in" }, "<");
        }

        // Step 4: Splat lands on Umar! Umar looks up, shocked!
        tl.call(() => {
          setState((s) => ({
            ...s,
            splatFalling: false,
            umarHasSplat: true,
            umarLookUp: true,
            umarMode: "shocked",
            umarSpeech: "AREY YAAR! YE KYA HO GAYA?!",
            caption: 'Umar notices the splat: "AREY YAAR! YE KYA HO GAYA?!"',
          }));
        });
        tl.to({}, { duration: 1.7 });

        // Step 5 & 6: Umar panics & runs away, looks back once; Owner laughs & Dog looks curiously
        tl.call(() => {
          setState((s) => ({
            ...s,
            umarLookUp: false,
            umarMode: "running",
            umarFacing: "left",
            umarLookBack: true,
            ownerReaction: "laugh",
            ownerSpeech: "Haha! Bura din hai bhai!",
            dogFacingLeft: true,
            dogPose: "alert",
            dogSpeech: "?",
            caption: "Umar dashes off in panic while the owner laughs and Sheru watches!",
          }));
        });

        if (umarRef.current) {
          tl.to(umarRef.current, { x: -75, duration: 1.5, ease: "power1.in" });
        }
        tl.to({}, { duration: 0.8 });
      };

      const addStory6 = () => {
        // Step 1: Hen arrives walking toward the thela
        tl.call(() => {
          if (henRef.current) gsap.set(henRef.current, { x: -55 });
          setState({
            ...INITIAL_STATE,
            activeEpisode: "story6",
            caption: "Episode 6: A cute village hen strolls up to the thela...",
            henVisible: true,
            henMode: "walking",
            henFacing: "right",
            henSpeech: "Cluck!",
          });
        });

        if (henRef.current) {
          tl.to(henRef.current, { x: 165, duration: 2.0, ease: "power1.inOut" });
        }

        // Step 2: Hen stops & lays a single fresh egg with bounce & sparkle
        tl.call(() => {
          setState((s) => ({
            ...s,
            henMode: "laying",
            henSpeech: "Kukdu-ku!",
            caption: "The hen lays a single fresh farm egg!",
          }));
        });
        tl.to({}, { duration: 0.7 });

        tl.call(() => {
          setState((s) => ({
            ...s,
            henMode: "idle",
            henSpeech: null,
            omeletteStage: "laid-egg",
          }));
        });
        tl.to({}, { duration: 1.0 });

        // Step 3: Owner notices, reacts happily & picks up the egg
        tl.call(() => {
          setState((s) => ({
            ...s,
            ownerReaction: "laugh",
            ownerSpeech: "Arey wah! Aaj toh fresh anda mil gaya!",
            caption: 'Owner: "Arey wah! Aaj toh fresh anda mil gaya!"',
          }));
        });
        tl.to({}, { duration: 1.6 });

        // Step 4: Owner cracks that exact egg onto the tawa & adds onion/chilli/spices
        tl.call(() => {
          setState((s) => ({
            ...s,
            ownerReaction: "prepare",
            ownerSpeech: null,
            omeletteStage: "cracking",
            caption: "He cracks the fresh egg right over the hot tawa...",
          }));
        });
        tl.to({}, { duration: 1.1 });

        tl.call(() => {
          setState((s) => ({
            ...s,
            omeletteStage: "mixing",
            caption: "Adding chopped onions, green chilli, and street spices...",
          }));
        });
        tl.to({}, { duration: 1.1 });

        // Step 5: Sizzling, bubbling, cooking & flipping
        tl.call(() => {
          setState((s) => ({
            ...s,
            omeletteStage: "sizzling",
            ownerSpeech: "Ab banega garma garam omelette!",
            caption: 'Owner: "Ab banega garma garam omelette!"',
          }));
        });
        tl.to({}, { duration: 1.6 });

        tl.call(() => {
          setState((s) => ({
            ...s,
            omeletteStage: "flipped",
            caption: "A crisp spatula flip on the tawa!",
          }));
        });
        tl.to({}, { duration: 1.0 });

        // Step 6 & 7: Plated & served; Hen pleased, Dog curious!
        tl.call(() => {
          setState((s) => ({
            ...s,
            omeletteStage: "plated",
            ownerReaction: "proud",
            ownerSpeech: "Garam Garam, Fresh Fresh!",
            henMode: "pleased",
            henSpeech: "Cluck! 🐔",
            dogFacingLeft: true,
            dogPose: "alert",
            dogSpeech: "👀",
            caption: "Garam Garam, Fresh Fresh! Even Sheru and the hen admire it!",
          }));
        });
        if (henRef.current) {
          tl.to(henRef.current, { x: 145, duration: 0.7, ease: "power1.inOut" });
          tl.to(henRef.current, { x: 175, duration: 0.7, ease: "power1.inOut" });
        }
        tl.to({}, { duration: 1.1 });

        if (henRef.current) {
          tl.call(() => setState((s) => ({ ...s, henFacing: "left", henMode: "walking" })));
          tl.to(henRef.current, { x: -65, duration: 1.5, ease: "power1.in" });
        }
      };

      if (mode === "story1") addStory1();
      else if (mode === "story2") addStory2();
      else if (mode === "story3") addStory3();
      else if (mode === "story4") addStory4();
      else if (mode === "story5") addStory5();
      else if (mode === "story6") addStory6();
      else {
        addStory1();
        tl.to({}, { duration: 0.7 });
        addStory2();
        tl.to({}, { duration: 0.7 });
        addStory3();
        tl.to({}, { duration: 0.7 });
        addStory4();
        tl.to({}, { duration: 0.7 });
        addStory5();
        tl.to({}, { duration: 0.7 });
        addStory6();
      }
    },
    [shouldReduceMotion]
  );

  // Auto-play all 4 stories sequentially once when hero mounts
  useEffect(() => {
    if (!autoStart || hasAutoPlayedRef.current) return;
    hasAutoPlayedRef.current = true;
    const timer = window.setTimeout(() => {
      playSequence("all");
    }, 600);
    return () => window.clearTimeout(timer);
  }, [autoStart, playSequence]);

  // Pause GSAP timeline when hero scrolls out of view (unless user manually paused)
  useEffect(() => {
    if (!timelineRef.current) return;
    if (isHeroVisible && !state.isPaused) {
      timelineRef.current.resume();
    } else {
      timelineRef.current.pause();
    }
  }, [isHeroVisible, state.isPaused]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, []);

  return {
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
  };
}

interface StoryLayerProps {
  state: StorySceneState;
  girlRef: React.RefObject<SVGGElement | null>;
  piyushRef: React.RefObject<SVGGElement | null>;
  narendraRef: React.RefObject<SVGGElement | null>;
  counterPlateRef: React.RefObject<SVGGElement | null>;
  udayRef: React.RefObject<SVGGElement | null>;
  gauravRef: React.RefObject<SVGGElement | null>;
  umarRef: React.RefObject<SVGGElement | null>;
  birdRef: React.RefObject<SVGGElement | null>;
  splatRef: React.RefObject<SVGGElement | null>;
  henRef: React.RefObject<SVGGElement | null>;
}

export function StoryActorsLayer({
  state,
  girlRef,
  piyushRef,
  narendraRef,
  counterPlateRef,
  udayRef,
  gauravRef,
  umarRef,
  birdRef,
  splatRef,
  henRef,
}: StoryLayerProps) {
  return (
    <g>
      {/* Story 2: Prepared 4 Boiled Eggs Plate on Counter */}
      <g
        ref={counterPlateRef}
        transform="translate(430, 353)"
        style={{ display: state.counterPlateVisible ? "inline" : "none" }}
      >
        <FourBoiledEggsPlate count={4} />
      </g>

      {/* Story 1: Piyush */}
      <g
        ref={piyushRef}
        transform="translate(-92, 431)"
        style={{ display: state.piyushVisible ? "inline" : "none" }}
      >
        <PiyushCharacter
          mode={state.piyushMode}
          facing={state.piyushFacing}
          lookBack={state.piyushLookBack}
          speech={state.piyushSpeech}
        />
      </g>

      {/* Story 1: Young Girl */}
      <g
        ref={girlRef}
        transform="translate(-45, 435)"
        style={{ display: state.girlVisible ? "inline" : "none" }}
      >
        <GirlCharacter
          mode={state.girlMode}
          facing={state.girlFacing}
          lookBack={state.girlLookBack}
          speech={state.girlSpeech}
        />
      </g>

      {/* Story 2: Narendra */}
      <g
        ref={narendraRef}
        transform="translate(-65, 429)"
        style={{ display: state.narendraVisible ? "inline" : "none" }}
      >
        <NarendraCharacter
          mode={state.narendraMode}
          hasPlate={state.narendraHasPlate}
          eggsRemaining={state.narendraEggs}
          speech={state.narendraSpeech}
        />
      </g>

      {/* Story 3: Tripod + Mounted Smartphone Prop */}
      <g
        transform="translate(182, 435)"
        style={{ display: state.tripodVisible ? "inline" : "none" }}
      >
        <TripodPhoneProp
          unfolded={state.tripodUnfolded}
          phoneMounted={state.tripodPhoneMounted}
          isRecording={state.tripodRecording}
          recordingSeconds={state.tripodSeconds}
        />
      </g>

      {/* Story 3: Uday */}
      <g
        ref={udayRef}
        transform="translate(-65, 431)"
        style={{ display: state.udayVisible ? "inline" : "none" }}
      >
        <UdayCharacter mode={state.udayMode} speech={state.udaySpeech} />
      </g>

      {/* Story 4: Gaurav */}
      <g
        ref={gauravRef}
        transform="translate(-65, 429)"
        style={{ display: state.gauravVisible ? "inline" : "none" }}
      >
        <GauravCharacter
          mode={state.gauravMode}
          hasPlate={state.gauravHasPlate}
          hasBottle={state.gauravHasBottle}
          tiltingBottle={state.gauravTiltingBottle}
          sauceJet={state.gauravSauceJet}
          hasStain={state.gauravHasStain}
          speech={state.gauravSpeech}
        />
      </g>

      {/* Story 5: Bird & Falling Splat & Umar */}
      <g
        ref={birdRef}
        transform="translate(-45, 105)"
        style={{ display: state.birdVisible ? "inline" : "none" }}
      >
        <BirdProp />
      </g>

      <g
        ref={splatRef}
        transform="translate(135, 112)"
        style={{ display: state.splatFalling ? "inline" : "none" }}
      >
        <ellipse cx="0" cy="0" rx="5" ry="7" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.5" />
      </g>

      <g
        ref={umarRef}
        transform="translate(-65, 429)"
        style={{ display: state.umarVisible ? "inline" : "none" }}
      >
        <UmarCharacter
          mode={state.umarMode}
          facing={state.umarFacing}
          lookUp={state.umarLookUp}
          lookBack={state.umarLookBack}
          hasSplat={state.umarHasSplat}
          speech={state.umarSpeech}
        />
      </g>

      {/* Story 6: Hen & Omelette Cooking Prop */}
      <OmeletteCookProp stage={state.omeletteStage} />

      <g
        ref={henRef}
        transform="translate(-55, 458)"
        style={{ display: state.henVisible ? "inline" : "none" }}
      >
        <HenCharacter
          mode={state.henMode}
          facing={state.henFacing}
          speech={state.henSpeech}
        />
      </g>
    </g>
  );
}
