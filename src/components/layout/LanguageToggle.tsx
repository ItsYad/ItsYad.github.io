"use client";

import React from "react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { language, setLanguage } = usePortfolio();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`inline-flex h-9 items-center border-2 border-[var(--border)] bg-[var(--surface)] brutal-shadow-sm ${className}`}
    >
      <button
        type="button"
        onClick={() => setLanguage("id")}
        aria-pressed={language === "id"}
        className={`h-full px-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
          language === "id"
            ? "bg-[var(--accent)] text-[var(--accent-ink)]"
            : "text-[var(--text-primary)] hover:bg-[var(--surface-muted)]"
        }`}
      >
        ID
      </button>
      <span aria-hidden="true" className="h-full w-[2px] bg-[var(--border)]" />
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        className={`h-full px-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
          language === "en"
            ? "bg-[var(--accent)] text-[var(--accent-ink)]"
            : "text-[var(--text-primary)] hover:bg-[var(--surface-muted)]"
        }`}
      >
        EN
      </button>
    </div>
  );
}
