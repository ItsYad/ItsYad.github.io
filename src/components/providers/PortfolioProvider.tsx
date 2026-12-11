"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { MotionConfig } from "framer-motion";
import { Language, Theme } from "@/types/portfolio";
import { translations, TranslationDictionary } from "@/data/translations";

interface PortfolioContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  t: TranslationDictionary;
  mounted: boolean;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

const THEME_STORAGE_KEY = "zr-theme";
const LANG_STORAGE_KEY = "zr-lang";
const STORE_EVENT = "zr-preferences-change";

function subscribeStore(callback: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === THEME_STORAGE_KEY || e.key === LANG_STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener(STORE_EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(STORE_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getLanguageSnapshot(): Language {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === "en" || saved === "id") return saved;
  } catch {
    // Ignore storage read errors
  }
  return "id";
}

function getThemeSnapshot(): Theme {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "dark" || saved === "light") return saved;
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
  } catch {
    // Ignore storage read errors
  }
  return "light";
}

function subscribeEmpty() {
  return () => {};
}

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore<Language>(
    subscribeStore,
    getLanguageSnapshot,
    () => "id"
  );
  const theme = useSyncExternalStore<Theme>(
    subscribeStore,
    getThemeSnapshot,
    () => "light"
  );
  const mounted = useSyncExternalStore(
    subscribeEmpty,
    () => true,
    () => false
  );

  // Sync DOM attributes & document title when store values change
  useEffect(() => {
    const isDark = theme === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.lang = language;
    document.title = translations[language].meta.title;
  }, [language, theme]);

  const setLanguage = (lang: Language) => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new Event(STORE_EVENT));
  };

  const toggleLanguage = () => {
    setLanguage(language === "id" ? "en" : "id");
  };

  const setTheme = (nextTheme: Theme) => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new Event(STORE_EVENT));
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <MotionConfig reducedMotion="user">
      <PortfolioContext.Provider
        value={{
          language,
          setLanguage,
          toggleLanguage,
          theme,
          setTheme,
          toggleTheme,
          t: translations[language],
          mounted,
        }}
      >
        {children}
      </PortfolioContext.Provider>
    </MotionConfig>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used inside PortfolioProvider");
  }
  return ctx;
}
