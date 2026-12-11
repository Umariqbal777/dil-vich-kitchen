"use client";

import { motion, useReducedMotion } from "framer-motion";

interface TripodPhonePropProps {
  unfolded: boolean;
  phoneMounted: boolean;
  isRecording: boolean;
  recordingSeconds: number;
}

export default function TripodPhoneProp({
  unfolded,
  phoneMounted,
  isRecording,
  recordingSeconds,
}: TripodPhonePropProps) {
  const shouldReduceMotion = useReducedMotion();
  const formattedTime = `00:0${Math.min(9, Math.max(0, recordingSeconds))}`;

  return (
    <g filter="url(#pencil-wobble)" aria-label="Tripod with mounted smartphone">
      {/* Ground Shadow */}
      <ellipse cx="0" cy="48" rx={unfolded ? 20 : 10} ry="4" fill="url(#pencil-hatch)" />

      {/* Tripod Legs */}
      {unfolded ? (
        <g>
          <line x1="0" y1="6" x2="-15" y2="47" stroke="#2B241E" strokeWidth="3" strokeLinecap="round" />
          <line x1="0" y1="6" x2="0" y2="48" stroke="#5A4D41" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="0" y1="6" x2="15" y2="47" stroke="#2B241E" strokeWidth="3" strokeLinecap="round" />
        </g>
      ) : (
        <line x1="0" y1="10" x2="0" y2="47" stroke="#2B241E" strokeWidth="3.5" strokeLinecap="round" />
      )}

      {/* Center Pole & Holder Clamp */}
      <line x1="0" y1="-12" x2="0" y2="8" stroke="#2B241E" strokeWidth="3" strokeLinecap="round" />
      <rect x="-7" y="-16" width="14" height="6" rx="2" fill="#5A4D41" stroke="#2B241E" strokeWidth="1.5" />

      {/* Mounted Smartphone */}
      {phoneMounted && (
        <g transform="translate(0, -28)">
          <rect
            x="-10"
            y="-14"
            width="20"
            height="30"
            rx="3.5"
            fill="#2B241E"
            stroke="#2B241E"
            strokeWidth="1.8"
          />
          {/* Phone Screen */}
          <rect x="-8" y="-11" width="16" height="23" rx="2" fill="#FBF6EB" />

          {/* Recording UI */}
          {isRecording ? (
            <g>
              <motion.circle
                cx="-4"
                cy="-7"
                r="2.2"
                fill="#C64B39"
                animate={shouldReduceMotion ? {} : { opacity: [1, 0.25, 1] }}
                transition={{ duration: 0.7, repeat: Infinity }}
              />
              <text
                x="2"
                y="-5.5"
                fill="#C64B39"
                fontSize="5"
                fontWeight="700"
                fontFamily="var(--font-kalam), cursive"
              >
                REC
              </text>
              <text
                x="0"
                y="4"
                textAnchor="middle"
                fill="#2B241E"
                fontSize="5.5"
                fontWeight="700"
              >
                {formattedTime}
              </text>
            </g>
          ) : (
            <circle cx="0" cy="0" r="3" fill="#D89A2B" opacity="0.65" />
          )}
        </g>
      )}
    </g>
  );
}
