"use client";

import React, { useState } from "react";
import { Menu } from "lucide-react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { useActiveSection } from "@/hooks/useActiveSection";
import { profileData } from "@/data/profile";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const { t } = usePortfolio();
  const activeSection = useActiveSection();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { id: "about", href: "#about", label: t.nav.about, index: "01" },
    { id: "experience", href: "#experience", label: t.nav.experience, index: "02" },
    { id: "projects", href: "#projects", label: t.nav.projects, index: "03" },
    { id: "skills", href: "#skills", label: t.nav.skills, index: "04" },
    { id: "gallery", href: "#gallery", label: t.nav.gallery, index: "05" },
    { id: "contact", href: "#contact", label: t.nav.contact, index: "06" },
  ];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:border-2 focus:border-[var(--border)] focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:uppercase focus:text-[var(--accent-ink)]"
      >
        {t.nav.skipToContent}
      </a>

      <header className="sticky top-0 z-40 w-full border-b-2 border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* ZR Monogram + Wordmark */}
          <a
            href="#hero"
            className="group flex items-center gap-3 focus-visible:outline-none"
            aria-label={`${profileData.displayName} — Home`}
          >
            <span className="inline-flex h-9 w-9 items-center justify-center border-2 border-[var(--border)] bg-[var(--accent)] font-display text-sm font-bold tracking-tight text-[var(--accent-ink)] brutal-shadow-sm transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
              {profileData.monogram}
            </span>
            <span className="hidden font-display text-sm font-bold uppercase tracking-wider text-[var(--text-primary)] sm:inline-block">
              {profileData.displayName}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors ${
                    isActive
                      ? "bg-[var(--accent)] text-[var(--accent-ink)] border-2 border-[var(--border)]"
                      : "text-[var(--text-primary)] border-2 border-transparent hover:border-[var(--border)] hover:bg-[var(--surface)]"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2.5">
            <div className="hidden items-center gap-2.5 sm:flex">
              <LanguageToggle />
              <ThemeToggle />
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t.nav.openMenu}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center border-2 border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] brutal-shadow-sm brutal-interactive hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] md:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={navLinks}
        activeSection={activeSection}
      />
    </>
  );
}
