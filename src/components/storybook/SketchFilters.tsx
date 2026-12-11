"use client";

export default function SketchFilters() {
  return (
    <defs>
      {/* Organic Pencil / Ink Wobble Filter */}
      <filter id="pencil-wobble" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.035"
          numOctaves="3"
          result="noise"
          seed="7"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="noise"
          scale="1.8"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>

      {/* Soft Watercolor Wash Filter */}
      <filter id="watercolor-wash" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.025"
          numOctaves="2"
          result="washNoise"
          seed="3"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="washNoise"
          scale="4"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>

      {/* Pencil Cross-Hatching Pattern */}
      <pattern
        id="pencil-hatch"
        width="8"
        height="8"
        patternTransform="rotate(35 0 0)"
        patternUnits="userSpaceOnUse"
      >
        <line
          x1="0"
          y1="0"
          x2="0"
          y2="8"
          stroke="#2B241E"
          strokeWidth="0.7"
          strokeOpacity="0.16"
        />
      </pattern>
    </defs>
  );
}
