"use client";

import React from "react";
import { ImageIcon } from "lucide-react";

interface PlaceholderFrameProps {
  label: string;
  sublabel?: string;
  aspectClass?: string;
  tag?: string;
  className?: string;
  compact?: boolean;
}

export function PlaceholderFrame({
  label,
  sublabel,
  aspectClass = "aspect-[4/5]",
  tag,
  className = "",
  compact = false,
}: PlaceholderFrameProps) {
  return (
    <div
      role="img"
      aria-label={sublabel ? `${label} — ${sublabel}` : label}
      className={`relative flex flex-col items-center justify-center overflow-hidden border-2 border-[var(--border)] bg-[var(--surface)] editorial-grid-bg ${aspectClass} ${className}`}
    >
      {/* Architectural corner crop marks */}
      <span aria-hidden="true" className="absolute left-2.5 top-2.5 h-3 w-3 border-l-2 border-t-2 border-[var(--border)]" />
      <span aria-hidden="true" className="absolute right-2.5 top-2.5 h-3 w-3 border-r-2 border-t-2 border-[var(--border)]" />
      <span aria-hidden="true" className="absolute bottom-2.5 left-2.5 h-3 w-3 border-b-2 border-l-2 border-[var(--border)]" />
      <span aria-hidden="true" className="absolute bottom-2.5 right-2.5 h-3 w-3 border-b-2 border-r-2 border-[var(--border)]" />

      {tag && (
        <span className="absolute left-4 top-4 border border-[var(--border)] bg-[var(--accent)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent-ink)]">
          {tag}
        </span>
      )}

      <div className={`relative z-10 flex flex-col items-center text-center ${compact ? "px-3 py-2" : "px-6 py-6"}`}>
        <div
          className={`flex items-center justify-center border-2 border-[var(--border)] bg-[var(--bg)] ${
            compact ? "mb-2 h-8 w-8" : "mb-3 h-12 w-12"
          }`}
        >
          <ImageIcon className={compact ? "h-4 w-4 text-[var(--text-primary)]" : "h-5 w-5 text-[var(--text-primary)]"} />
        </div>
        <p
          className={`font-mono font-bold uppercase tracking-wider text-[var(--text-primary)] ${
            compact ? "text-[10px] leading-tight" : "text-xs sm:text-sm"
          }`}
        >
          {label}
        </p>
        {sublabel && (
          <p className="mt-1.5 max-w-[24ch] font-sans text-xs text-[var(--text-secondary)]">
            {sublabel}
          </p>
        )}
      </div>
    </div>
  );
}
