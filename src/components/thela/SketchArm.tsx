"use client";

import type { ReactNode } from "react";

export type HandPose = "relaxed" | "open" | "grip";

interface SketchHandProps {
  x?: number;
  y?: number;
  side?: "left" | "right";
  pose?: HandPose;
  skinColor?: string;
  rotate?: number;
  scale?: number;
}

/**
 * Hand-drawn ink-outlined human hand with palm, opposing thumb, and articulated fingers.
 * Origin (0, 0) sits at the wrist; hand extends downward (+y) before rotation.
 */
export function SketchHand({
  x = 0,
  y = 0,
  side = "right",
  pose = "relaxed",
  skinColor = "#E5AD7E",
  rotate = 0,
  scale = 1,
}: SketchHandProps) {
  const mirrorX = side === "left" ? -1 : 1;

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${mirrorX * scale}, ${scale})`}>
      {pose === "open" && (
        <g>
          <path
            d="M-2.5 0 C-4.8 1.4, -6.6 3.5, -5.8 5.4 C-5.2 6.5, -3.7 6.0, -3.1 4.8 L-3.3 10.5 C-3.3 12.2, -1.7 12.3, -1.5 10.6 L-1.0 6.8 L-0.8 11.8 C-0.8 13.5, 0.9 13.5, 1.0 11.8 L1.2 6.8 L1.6 11.2 C1.6 12.8, 3.1 12.7, 3.1 11.0 L3.1 7.0 L3.6 9.6 C3.7 11.0, 5.0 10.7, 4.9 9.0 C5.0 5.5, 4.2 2.2, 2.5 0 Z"
            fill={skinColor}
            stroke="#2B241E"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M-1.8 4.2 Q1.0 5.2 3.2 4.0" stroke="#2B241E" strokeWidth="0.9" fill="none" opacity="0.55" strokeLinecap="round" />
        </g>
      )}

      {pose === "grip" && (
        <g>
          <path
            d="M-2.3 0 C-4.5 1.4, -5.0 4.2, -3.6 5.6 C-2.6 6.4, -1.6 5.8, -1.6 4.8 L-1.8 8.4 C-1.8 9.8, 3.4 9.8, 3.6 8.0 C4.2 5.2, 3.8 2.0, 2.3 0 Z"
            fill={skinColor}
            stroke="#2B241E"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <line x1="-0.3" y1="4.4" x2="-0.3" y2="8.6" stroke="#2B241E" strokeWidth="0.9" opacity="0.65" strokeLinecap="round" />
          <line x1="1.1" y1="4.2" x2="1.1" y2="8.6" stroke="#2B241E" strokeWidth="0.9" opacity="0.65" strokeLinecap="round" />
          <line x1="2.4" y1="4.4" x2="2.4" y2="8.2" stroke="#2B241E" strokeWidth="0.9" opacity="0.65" strokeLinecap="round" />
        </g>
      )}

      {pose === "relaxed" && (
        <g>
          <path
            d="M-2.2 0 C-4.2 1.8, -5.5 4.2, -4.6 6.2 C-4.0 7.2, -2.8 6.8, -2.5 5.4 L-2.2 9.8 C-2.2 11.4, -0.8 11.6, -0.6 10.0 L-0.4 10.8 C-0.3 12.4, 1.2 12.4, 1.3 10.6 L1.5 10.2 C1.6 11.6, 3.0 11.5, 3.0 9.8 L3.1 8.8 C3.2 10.0, 4.3 9.8, 4.2 8.2 C4.4 5.2, 3.8 2.2, 2.2 0 Z"
            fill={skinColor}
            stroke="#2B241E"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <line x1="-0.5" y1="7.0" x2="-0.5" y2="10.2" stroke="#2B241E" strokeWidth="0.85" opacity="0.6" strokeLinecap="round" />
          <line x1="1.4" y1="6.8" x2="1.4" y2="9.8" stroke="#2B241E" strokeWidth="0.85" opacity="0.6" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
}

interface SketchArmProps {
  side: "left" | "right";
  skinColor?: string;
  sleeveColor?: string;
  pose?: HandPose;
  /** Offset from shoulder (0,0) to wrist (defaults to natural hanging arm). */
  wristX?: number;
  wristY?: number;
  handRotate?: number;
  handScale?: number;
  /** Optional prop rendered behind the hand (so grip fingers wrap on top of it). */
  heldProp?: ReactNode;
}

/**
 * Hand-drawn ink-outlined arm with short sleeve cuff, elbow bend, tapered forearm, and realistic hand.
 * Origin (0, 0) is the shoulder joint.
 */
export function SketchArm({
  side,
  skinColor = "#E5AD7E",
  sleeveColor,
  pose = "relaxed",
  wristX,
  wristY = 23,
  handRotate,
  handScale = 0.95,
  heldProp,
}: SketchArmProps) {
  const dir = side === "left" ? -1 : 1;
  const wx = wristX ?? dir * 6;
  const elbowX = dir * 8.5;
  const elbowY = wristY * 0.52;

  // Compute inner and outer arm edges around shoulder -> elbow -> wrist for an outlined tapered limb
  const outerShoulderX = dir * 2.8;
  const innerShoulderX = -dir * 2.6;
  const outerElbowX = elbowX + dir * 2.8;
  const innerElbowX = elbowX - dir * 2.4;
  const outerWristX = wx + dir * 2.1;
  const innerWristX = wx - dir * 2.1;

  const defaultHandRotate = side === "left" ? 10 : -10;

  return (
    <g>
      {/* Tapered Arm with Ink Outline */}
      <path
        d={`M${outerShoulderX} -1 Q${outerElbowX} ${elbowY} ${outerWristX} ${wristY} L${innerWristX} ${wristY} Q${innerElbowX} ${elbowY} ${innerShoulderX} 1 Z`}
        fill={skinColor}
        stroke="#2B241E"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      {/* Subtle Elbow Crease */}
      <path
        d={`M${elbowX - dir * 1.3} ${elbowY} Q${elbowX} ${elbowY + 1.5} ${elbowX + dir * 1.4} ${elbowY}`}
        stroke="#2B241E"
        strokeWidth="0.9"
        fill="none"
        opacity="0.45"
        strokeLinecap="round"
      />

      {/* Short Sleeve Cap */}
      {sleeveColor && (
        <path
          d={`M${-dir * 2.8} -3 C${dir * 2} -4, ${dir * 6.5} 1, ${dir * 7.8} 7.5 L${-dir * 2.2} 9 C${-dir * 3} 4, ${-dir * 3.2} 0, ${-dir * 2.8} -3 Z`}
          fill={sleeveColor}
          stroke="#2B241E"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      )}

      {heldProp}

      <SketchHand
        x={wx}
        y={wristY - 0.5}
        side={side}
        pose={pose}
        skinColor={skinColor}
        rotate={handRotate ?? defaultHandRotate}
        scale={handScale}
      />
    </g>
  );
}
