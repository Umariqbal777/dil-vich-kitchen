"use client";

interface FourBoiledEggsPlateProps {
  count?: number;
}

/**
 * Hand-drawn plate displaying the exact count of boiled eggs (default 4).
 */
export default function FourBoiledEggsPlate({ count = 4 }: FourBoiledEggsPlateProps) {
  const clamped = Math.max(0, Math.min(4, count));
  const eggPositions = [
    { cx: -11, cy: -3 },
    { cx: -3, cy: -5 },
    { cx: 5, cy: -5 },
    { cx: 12, cy: -3 },
  ];

  return (
    <g aria-label={`Plate with ${clamped} boiled eggs`}>
      {/* Hand-drawn Plate */}
      <ellipse cx="0" cy="2" rx="22" ry="6" fill="#FBF6EB" stroke="#2B241E" strokeWidth="1.9" />
      <ellipse cx="0" cy="1" rx="16" ry="3.8" fill="#F3EAD6" stroke="#2B241E" strokeWidth="1" />

      {/* Exactly `count` Boiled Eggs */}
      {eggPositions.slice(0, clamped).map((pos, idx) => (
        <g key={idx}>
          <ellipse
            cx={pos.cx}
            cy={pos.cy}
            rx="4.6"
            ry="6.2"
            fill="#FFFFFF"
            stroke="#2B241E"
            strokeWidth="1.5"
          />
          <circle cx={pos.cx} cy={pos.cy - 1} r="1.2" fill="#D89A2B" opacity="0.8" />
        </g>
      ))}
    </g>
  );
}
