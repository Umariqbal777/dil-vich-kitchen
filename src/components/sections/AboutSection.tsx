"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SketchHand } from "@/components/thela/SketchArm";
import { Heart, TreeDeciduous } from "lucide-react";

export default function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="watercolor-wash-green py-12 sm:py-16"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-2">
        {/* Hand-Drawn Portrait of the Middle-Aged Owner & Sheru */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="sketch-box bg-[#FBF6EB] p-6"
        >
          <div className="mb-3 flex items-center gap-2 font-hand text-xs font-bold uppercase tracking-wider text-[#4F6D4A]">
            <TreeDeciduous className="h-4 w-4" />
            Under the Giant Tree
          </div>

          <svg
            viewBox="0 0 340 220"
            className="mx-auto h-56 w-full max-w-sm"
            aria-label="Hand-drawn portrait of the middle-aged white-haired, white-moustached thela owner and his white dog"
          >
            {/* Hand-Drawn Giant Tree in Background (replacing circle) */}
            <g opacity="0.9">
              {/* Ground Line */}
              <path d="M22 204 Q170 200 318 204" stroke="#2B241E" strokeWidth="1.8" fill="none" opacity="0.45" />
              {/* Tree Trunk & Branches */}
              <path
                d="M156 203 C158 175, 160 135, 158 96 C156 76, 136 58, 114 48 L126 41 C146 50, 159 62, 168 78 C177 60, 194 45, 218 36 L228 45 C204 56, 192 75, 190 98 C189 138, 194 176, 202 203 Z"
                fill="#B68B65"
                stroke="#2B241E"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Bark Texture */}
              <path
                d="M167 195 Q169 148 167 104 M181 196 Q179 152 182 106"
                stroke="#2B241E"
                strokeWidth="1.2"
                fill="none"
                opacity="0.5"
              />
              {/* Watercolor Leafy Canopy */}
              <g opacity="0.82">
                <circle cx="96" cy="54" r="36" fill="#4F6D4A" />
                <circle cx="144" cy="34" r="42" fill="#63845A" />
                <circle cx="196" cy="36" r="44" fill="#4F6D4A" />
                <circle cx="242" cy="58" r="34" fill="#63845A" />
                <circle cx="168" cy="54" r="38" fill="#7D9E70" />
              </g>
              {/* Hand-Drawn Canopy Outline */}
              <path
                d="M64 72 C52 56, 65 32, 90 32 C98 12, 130 6, 154 16 C178 2, 216 8, 228 30 C258 32, 278 54, 266 76 C248 92, 216 90, 196 82 C174 92, 144 90, 126 82 C102 92, 74 88, 64 72 Z"
                fill="none"
                stroke="#2B241E"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </g>
            {/* Ground shadow */}
            <ellipse cx="116" cy="206" rx="34" ry="6" fill="#2B241E" opacity="0.12" />
            <ellipse cx="234" cy="204" rx="28" ry="5.5" fill="#2B241E" opacity="0.12" />

            {/* Middle-Aged Owner Full Natural Proportions (45–50 yrs, consistent with main scene) */}
            {/* Trousers & Shoes */}
            <rect x="97" y="154" width="17" height="46" rx="4" fill="#263547" stroke="#2B241E" strokeWidth="2.1" />
            <rect x="118" y="154" width="17" height="46" rx="4" fill="#263547" stroke="#2B241E" strokeWidth="2.1" />
            <ellipse cx="104" cy="202" rx="11" ry="4.5" fill="#4A3525" stroke="#2B241E" strokeWidth="1.8" />
            <ellipse cx="128" cy="202" rx="11" ry="4.5" fill="#4A3525" stroke="#2B241E" strokeWidth="1.8" />

            {/* Arms with Ink-Outlined Rolled Sleeves & Forearms */}
            <path d="M74 140 C72 148, 75 154, 79 158 L86 156 C83 151, 82 145, 83 140 Z" fill="#E5AD7E" stroke="#2B241E" strokeWidth="1.8" />
            <path d="M87 104 C78 106, 73 120, 72 138 L85 139 C86 125, 88 115, 92 108 Z" fill="#FBF6EB" stroke="#2B241E" strokeWidth="1.9" strokeLinejoin="round" />
            <rect x="71" y="136" width="15" height="5" rx="1.5" fill="#F3EAD6" stroke="#2B241E" strokeWidth="1.5" />
            <SketchHand x={82} y={156} side="left" pose="relaxed" skinColor="#E5AD7E" rotate={10} scale={0.9} />

            <path d="M158 140 C160 148, 157 154, 153 158 L146 156 C149 151, 150 145, 149 140 Z" fill="#E5AD7E" stroke="#2B241E" strokeWidth="1.8" />
            <path d="M145 104 C154 106, 159 120, 160 138 L147 139 C146 125, 144 115, 140 108 Z" fill="#FBF6EB" stroke="#2B241E" strokeWidth="1.9" strokeLinejoin="round" />
            <rect x="146" y="136" width="15" height="5" rx="1.5" fill="#F3EAD6" stroke="#2B241E" strokeWidth="1.5" />
            <SketchHand x={150} y={156} side="right" pose="relaxed" skinColor="#E5AD7E" rotate={-10} scale={0.9} />

            {/* Light Cream Button-Up Shirt */}
            <path
              d="M84 108 C84 96, 148 96, 148 108 L142 156 L90 156 Z"
              fill="#FBF6EB"
              stroke="#2B241E"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M104 98 L116 113 L128 98" fill="#F3EAD6" stroke="#2B241E" strokeWidth="1.6" strokeLinejoin="round" />
            <line x1="116" y1="113" x2="116" y2="156" stroke="#2B241E" strokeWidth="1.5" />
            <circle cx="116" cy="123" r="1.6" fill="#2B241E" />
            <circle cx="116" cy="135" r="1.6" fill="#2B241E" />
            <circle cx="116" cy="147" r="1.6" fill="#2B241E" />
            <path d="M124 120 L137 120 L137 132 Q130.5 135 124 132 Z" fill="#F3EAD6" stroke="#2B241E" strokeWidth="1.3" />
            {/* Belt */}
            <rect x="92" y="152" width="48" height="6" rx="1.5" fill="#4A3525" stroke="#2B241E" strokeWidth="1.4" />
            <rect x="112" y="151" width="8" height="8" rx="1" fill="#D89A2B" stroke="#2B241E" strokeWidth="1.2" />

            {/* Neck & Middle-Aged Face */}
            <rect x="108" y="88" width="16" height="12" rx="5" fill="#D99B6B" stroke="#2B241E" strokeWidth="1.5" />
            <path
              d="M94 64 C94 46, 138 46, 138 64 L137 77 C136 90, 127 95, 116 95 C105 95, 96 90, 95 77 Z"
              fill="#E5AD7E"
              stroke="#2B241E"
              strokeWidth="2.1"
            />
            <circle cx="92" cy="70" r="4.2" fill="#D99B6B" stroke="#2B241E" strokeWidth="1.5" />
            <circle cx="140" cy="70" r="4.2" fill="#D99B6B" stroke="#2B241E" strokeWidth="1.5" />
            {/* Full White Hair */}
            <path
              d="M91 67 C89 45, 100 33, 118 34 C135 34, 144 45, 141 67 C139 54, 132 48, 120 47 C110 47, 103 52, 97 56 C94 59, 92 63, 91 67 Z"
              fill="#FFFFFF"
              stroke="#2B241E"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M101 59 Q107 55 113 59" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" fill="none" />
            <path d="M119 59 Q125 55 131 59" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" fill="none" />
            <circle cx="107" cy="66" r="2.6" fill="#2B241E" />
            <circle cx="125" cy="66" r="2.6" fill="#2B241E" />
            <path d="M107 83 Q116 90 125 83" stroke="#2B241E" strokeWidth="2" fill="none" strokeLinecap="round" />
            {/* Thick Prominent White Moustache */}
            <path
              d="M116 76 C108 73, 96 76, 92 84 C98 87, 109 85, 116 80 C123 85, 134 87, 140 84 C136 76, 124 73, 116 76 Z"
              fill="#FFFFFF"
              stroke="#2B241E"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />

            {/* White Dog Sitting Properly with Paws & Tail */}
            <path d="M254 184 Q276 172 272 158 Q262 160 253 177 Z" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.9" />
            <ellipse cx="234" cy="180" rx="20" ry="22" fill="#FFFFFF" stroke="#2B241E" strokeWidth="2" />
            <rect x="218" y="180" width="8" height="22" rx="4" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.7" />
            <rect x="230" y="181" width="8" height="21" rx="4" fill="#FFFFFF" stroke="#2B241E" strokeWidth="1.7" />
            <path d="M216 163 Q230 170 244 163" stroke="#C64B39" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <circle cx="228" cy="168" r="2.6" fill="#D89A2B" stroke="#2B241E" strokeWidth="1.1" />
            <circle cx="230" cy="147" r="17" fill="#FFFFFF" stroke="#2B241E" strokeWidth="2" />
            <ellipse cx="213" cy="148" rx="5.5" ry="11" transform="rotate(14 213 148)" fill="#F5ECD7" stroke="#2B241E" strokeWidth="1.6" />
            <ellipse cx="247" cy="148" rx="5.5" ry="11" transform="rotate(-14 247 148)" fill="#F5ECD7" stroke="#2B241E" strokeWidth="1.6" />
            <circle cx="223" cy="144" r="2.5" fill="#2B241E" />
            <circle cx="237" cy="144" r="2.5" fill="#2B241E" />
            <ellipse cx="230" cy="151" rx="3.8" ry="2.6" fill="#2B241E" />
          </svg>

          <p className="mt-3 text-center font-sketch text-2xl font-bold text-[#2B241E]">
            The Thela Owner &amp; Sheru — Every Evening Since Day One
          </p>
        </motion.div>

        {/* Story Copy */}
        <div>
          <span className="sketch-pill inline-flex items-center gap-1.5 bg-[#F3EAD6] px-3 py-1 font-hand text-xs font-bold text-[#4F6D4A]">
            <Heart className="h-3.5 w-3.5 text-[#C64B39]" />
            The Story Behind the Cart
          </span>
          <h2
            id="about-heading"
            className="font-sketch mt-2 text-4xl font-bold text-[#2B241E] sm:text-5xl"
          >
            Warmth, Butter &amp; Roadside Memories
          </h2>
          <p className="mt-4 font-story text-sm leading-relaxed text-[#5A4D41] sm:text-base">
            Every evening as the street lights flicker on beneath the giant shady tree, our
            thela owner fires up the seasoned iron tawa at <strong>Dil Vich Kitchen</strong>. Recognizable
            by his distinctive white hair, thick white moustache, and energetic smile — with his loyal
            white dog resting beside the cart wheels — the aroma of roasted jeera, buttered pav, and
            masala Maggi draws neighbors, students, and families alike.
          </p>
          <p className="mt-3 font-story text-sm leading-relaxed text-[#5A4D41] sm:text-base">
            Nothing here is pre-cooked or reheated. Every egg is cracked fresh, every omelette is
            flipped to golden perfection, and every bowl of Maggi is stirred to order —{" "}
            <strong className="font-hand text-[#C64B39]">Garam Garam, Fresh Fresh!</strong>
          </p>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {[
              { label: "Fresh Eggs", value: "Daily" },
              { label: "Hot Tawa", value: "Live" },
              { label: "Good Vibes", value: "100%" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="sketch-box bg-[#FBF6EB] p-3 text-center"
              >
                <div className="font-sketch text-2xl font-bold text-[#C64B39]">
                  {stat.value}
                </div>
                <div className="font-hand text-xs font-bold text-[#5A4D41]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
