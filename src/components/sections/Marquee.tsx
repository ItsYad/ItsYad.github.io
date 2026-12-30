"use client";

import React, { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";

/** Kata besar yang berganti tiap 1 detik, huruf masuk satu per satu. */
export function Marquee() {
  const { language, t } = usePortfolio();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const words = t.marquee.items;

  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % words.length), 1000);
    return () => window.clearInterval(timer);
  }, [paused, reduced, words.length]);

  const word = words[index].toLowerCase();

  return (
    <div className="bg-[#2447e5] text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-sm">{language === "id" ? "Aku bergerak di" : "I work across"}</p>
        <p key={word} aria-label={word} role="img" className="font-display text-5xl italic capitalize leading-tight sm:text-8xl lg:text-9xl">
          {word.split("").map((char, i) => (
            <span key={i} aria-hidden="true" className="flip-letter" style={{ animationDelay: `${i * 25}ms` }}>
              {char}
            </span>
          ))}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {words.map((w, i) => (
            <button
              key={w}
              type="button"
              aria-pressed={i === index}
              onClick={() => {
                setIndex(i);
                setPaused(true);
              }}
              className={`min-h-11 cursor-pointer rounded-full border border-white px-5 capitalize ${i === index ? "bg-white text-[#2447e5]" : ""}`}
            >
              {w.toLowerCase()}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? t.marquee.playLabel : t.marquee.pauseLabel}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white"
          >
            {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </div>
  );
}
