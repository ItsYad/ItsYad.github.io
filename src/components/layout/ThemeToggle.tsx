"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme, t, mounted } = usePortfolio();
  const isDark = mounted ? theme === "dark" : false;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? t.nav.switchThemeToLight : t.nav.switchThemeToDark}
      aria-pressed={isDark}
      title={isDark ? t.nav.switchThemeToLight : t.nav.switchThemeToDark}
      className={`inline-flex h-9 w-9 items-center justify-center border-2 border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] brutal-shadow-sm brutal-interactive hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer ${className}`}
    >
      {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
    </button>
  );
}
