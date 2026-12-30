"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { profileData } from "@/data/profile";

export function Footer() {
  const { t } = usePortfolio();

  const quickLinks = [
    { href: "#about", label: t.nav.about },
    { href: "#experience", label: t.nav.experience },
    { href: "#projects", label: t.nav.projects },
    { href: "#skills", label: t.nav.skills },
    { href: "#achievements", label: t.achievements.eyebrow },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <footer className="border-t-2 border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Left Identity */}
          <div className="md:col-span-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center border-2 border-[var(--border)] bg-[var(--accent)] font-display text-base font-bold text-[var(--accent-ink)] brutal-shadow-sm">
                {profileData.monogram}
              </span>
              <div>
                <p className="font-display text-lg font-bold uppercase tracking-tight">
                  {profileData.fullName}
                </p>
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                  {profileData.location}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md font-display text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
              {t.footer.tagline}
            </p>
          </div>

          {/* Middle Quick Links */}
          <div className="md:col-span-4">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
              {t.footer.navigationTitle}
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] underline-offset-4 hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Back to Top */}
          <div className="flex md:col-span-2 md:justify-end">
            <a
              href="#hero"
              className="inline-flex items-center gap-2 border-2 border-[var(--border)] bg-[var(--accent)] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-ink)] brutal-shadow-sm brutal-interactive"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t-2 border-[var(--border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-[var(--text-secondary)]">
            © 2026 {profileData.fullName}. {t.footer.rightsNote}
          </p>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-primary)]">
            {t.footer.editionLabel}
          </p>
        </div>
      </div>
    </footer>
  );
}
