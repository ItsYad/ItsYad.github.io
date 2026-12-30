"use client";

import React from "react";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  number: string;
  eyebrow: string;
  headline: string;
  intro?: string;
  className?: string;
}

export function SectionHeading({
  number,
  eyebrow,
  headline,
  intro,
  className = "",
}: SectionHeadingProps) {
  return (
    <Reveal className={`mb-12 md:mb-16 ${className}`}>
      <div className="flex flex-col gap-5 border-b-2 border-[var(--border)] pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 border-2 border-[var(--border)] bg-[var(--accent)] px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent-ink)] brutal-shadow-sm">
            <span aria-hidden="true">{"//"}</span>
            {eyebrow}
          </span>
          <span
            aria-hidden="true"
            className="font-display text-5xl font-bold leading-none tracking-tighter text-[var(--text-primary)] opacity-20 sm:text-6xl md:text-7xl select-none"
          >
            {number}
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="font-display text-3xl font-bold uppercase leading-[0.98] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:col-span-8 lg:text-6xl">
            {headline}
          </h2>
          {intro && (
            <p className="text-base leading-relaxed text-[var(--text-secondary)] lg:col-span-4 lg:text-right">
              {intro}
            </p>
          )}
        </div>
      </div>
    </Reveal>
  );
}
