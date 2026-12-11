"use client";

import { useEffect, useState } from "react";
import { MapPin, Navigation } from "lucide-react";
import { siteConfig } from "@/lib/config";

export default function LocationSection() {
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setMapReady(true), 100);
    return () => window.clearTimeout(timer);
  }, []);

  const mapsDirectionsUrl = siteConfig.mapShareUrl;
  const osmEmbedUrl =
    "https://www.openstreetmap.org/export/embed.html?bbox=77.277099%2C28.517605%2C77.283099%2C28.521605&layer=mapnik&marker=28.519605%2C77.280099";

  return (
    <section
      id="location"
      className="py-12 sm:py-16"
      aria-labelledby="location-heading"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="sketch-pill inline-flex items-center gap-1.5 bg-[#F3EAD6] px-3 py-1 font-hand text-xs font-bold text-[#C64B39]">
              <MapPin className="h-3.5 w-3.5" />
              Find the Thela
            </span>
            <h2
              id="location-heading"
              className="font-sketch mt-2 text-4xl font-bold text-[#2B241E] sm:text-5xl"
            >
              Visit Us Under the Big Tree
            </h2>
            <p className="mt-1 font-story text-sm text-[#5A4D41]">
              {siteConfig.thelaAddress}
            </p>
          </div>

          <a
            href={mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="sketch-pill inline-flex items-center gap-2 self-start bg-[#2B241E] px-4 py-2 font-hand text-xs font-bold text-[#FBF6EB] transition hover:bg-[#D96E2B]"
          >
            <Navigation className="h-4 w-4 text-[#D89A2B]" />
            Open in Google Maps
          </a>
        </div>

        <div className="sketch-box overflow-hidden bg-[#FBF6EB] p-2">
          {mapReady ? (
            <iframe
              title="Dil Vich Kitchen Thela Location Map"
              src={osmEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full rounded-xl border-0 sm:h-96"
            />
          ) : (
            <div className="flex h-72 w-full items-center justify-center rounded-xl bg-[#F3EAD6] font-hand text-sm text-[#5A4D41] sm:h-96">
              Loading map pin (28.519605, 77.280099)...
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
