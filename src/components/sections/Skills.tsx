"use client";

import React, { useState } from "react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { skillCategories } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Skills() {
  const { language, t } = usePortfolio();
  const [focusedDomain, setFocusedDomain] = useState<string>("all");

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b-2 border-[var(--border)] bg-[var(--bg)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="skills-heading">
          <SectionHeading
            number={t.skills.sectionNumber}
            eyebrow={t.skills.eyebrow}
            headline={t.skills.headline}
            intro={t.skills.intro}
          />
        </div>

        {/* Interactive Multidisciplinary Domain Filter */}
        <Reveal className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Highlight skill domain" className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFocusedDomain("all")}
              aria-pressed={focusedDomain === "all"}
              className={`border-2 border-[var(--border)] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                focusedDomain === "all"
                  ? "bg-[var(--accent)] text-[var(--accent-ink)] brutal-shadow-sm"
                  : "bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--surface-muted)]"
              }`}
            >
              {t.skills.lensAll}
            </button>
            {skillCategories.map((cat) => {
              const active = focusedDomain === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFocusedDomain(cat.id)}
                  aria-pressed={active}
                  className={`border-2 border-[var(--border)] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--accent)] text-[var(--accent-ink)] brutal-shadow-sm"
                      : "bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--surface-muted)]"
                  }`}
                >
                  {cat.number} · {cat.title[language]}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-[11px] text-[var(--text-secondary)]">
            {t.skills.noRatingsNote}
          </p>
        </Reveal>

        {/* 2x2 Asymmetric Editorial Modules */}
        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((cat, idx) => {
            const isHighlighted = focusedDomain === "all" || focusedDomain === cat.id;
            const isAccentHeader = idx === 0 || idx === 2;

            return (
              <Reveal key={cat.id} delay={idx * 0.06}>
                <article
                  className={`flex h-full flex-col justify-between border-2 border-[var(--border)] bg-[var(--surface)] transition-opacity duration-200 brutal-shadow ${
                    isHighlighted ? "opacity-100" : "opacity-45"
                  }`}
                >
                  <div>
                    <div
                      className={`flex items-center justify-between border-b-2 border-[var(--border)] px-6 py-4 ${
                        isAccentHeader
                          ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                          : "bg-[var(--surface-muted)] text-[var(--text-primary)]"
                      }`}
                    >
                      <span className="font-mono text-xs font-bold uppercase tracking-widest">
                        {cat.number} {"//"} {cat.accentLabel[language]}
                      </span>
                      <span className="font-mono text-xs font-bold">
                        {cat.skills[language].length}
                      </span>
                    </div>

                    <div className="p-6">
                      <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                        {cat.title[language]}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {cat.subtitle[language]}
                      </p>

                      <ul className="mt-6 flex flex-wrap gap-2.5">
                        {cat.skills[language].map((skill) => (
                          <li
                            key={skill}
                            className="border-2 border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono text-xs font-bold text-[var(--text-primary)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
