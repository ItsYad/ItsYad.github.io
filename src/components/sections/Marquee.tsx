"use client";

import React, { useState } from "react";
import { Pause, Play } from "lucide-react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";

export function Marquee() {
  const { t } = usePortfolio();
  const [paused, setPaused] = useState(false);

  const sequence = [...t.marquee.items, ...t.marquee.items, ...t.marquee.items];

  return (
    <div
      aria-label="Brand themes ticker"
      className="marquee-container relative flex items-center overflow-hidden border-b-2 border-[var(--border)] bg-[var(--accent)] text-[#101010]"
    >
      <div className="flex w-full items-center overflow-hidden py-3.5 pr-12">
        <div
          className="animate-marquee flex items-center gap-8"
          data-paused={paused ? "true" : "false"}
        >
          {/* Duplicate tracks for seamless loop */}
          {[0, 1].map((track) => (
            <div key={track} aria-hidden={track === 1} className="flex shrink-0 items-center gap-8">
              {sequence.map((item, idx) => (
                <span key={`${track}-${idx}`} className="flex items-center gap-8">
                  <span className="font-display text-lg font-bold uppercase tracking-widest sm:text-xl">
                    {item}
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-block h-2.5 w-2.5 rotate-45 border border-[#101010] bg-[#101010]"
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Accessible Motion Control */}
      <button
        type="button"
        onClick={() => setPaused((prev) => !prev)}
        aria-label={paused ? t.marquee.playLabel : t.marquee.pauseLabel}
        aria-pressed={paused}
        title={paused ? t.marquee.playLabel : t.marquee.pauseLabel}
        className="absolute right-2 z-10 inline-flex h-8 w-8 items-center justify-center border-2 border-[#101010] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[#101010] hover:text-[#C5F467] cursor-pointer"
      >
        {paused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
      </button>
    </div>
  );
}
