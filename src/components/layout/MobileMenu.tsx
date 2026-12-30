"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import { profileData } from "@/data/profile";

interface NavLinkItem {
  id: string;
  href: string;
  label: string;
  index: string;
}

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: NavLinkItem[];
  activeSection: string;
}

export function MobileMenu({ isOpen, onClose, links, activeSection }: MobileMenuProps) {
  const { t } = usePortfolio();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col bg-[var(--bg)] text-[var(--text-primary)] md:hidden"
        >
          {/* Top bar inside drawer */}
          <div className="flex h-16 items-center justify-between border-b-2 border-[var(--border)] px-5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center border-2 border-[var(--border)] bg-[var(--accent)] font-display text-sm font-bold text-[var(--accent-ink)]">
                {profileData.monogram}
              </span>
              <span className="font-display text-sm font-bold uppercase tracking-wider">
                {profileData.displayName}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.nav.closeMenu}
              className="inline-flex h-10 w-10 items-center justify-center border-2 border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] brutal-shadow-sm cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Nav items */}
          <nav className="flex flex-1 flex-col justify-between overflow-y-auto px-5 py-8">
            <ul className="flex flex-col gap-3">
              {links.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + idx * 0.04 }}
                  >
                    <a
                      href={link.href}
                      onClick={onClose}
                      className={`flex items-center justify-between border-2 border-[var(--border)] px-4 py-4 font-display text-2xl font-bold uppercase tracking-tight transition-colors ${
                        isActive
                          ? "bg-[var(--accent)] text-[var(--accent-ink)] brutal-shadow-sm"
                          : "bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--surface-muted)]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-xs opacity-70">{link.index}</span>
                        <span>{link.label}</span>
                      </span>
                      <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t-2 border-[var(--border)] pt-6">
              <div className="flex items-center gap-3">
                <LanguageToggle />
                <ThemeToggle />
              </div>
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                {profileData.location}
              </span>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
