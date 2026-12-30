"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, FileEdit } from "lucide-react";
import { MajorExperience } from "@/types/portfolio";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";

interface ExperienceItemProps {
  item: MajorExperience;
  index: number;
}

export function ExperienceItem({ item, index }: ExperienceItemProps) {
  const { language, t } = usePortfolio();
  const [expanded, setExpanded] = useState(index === 0);
  const [slideIdx, setSlideIdx] = useState(0);

  const slides =
    item.imagePaths && item.imagePaths.length > 0
      ? item.imagePaths
      : item.imagePath
        ? [{ src: item.imagePath, caption: item.position }]
        : [];
  const safeSlideIdx = slides.length > 0 ? slideIdx % slides.length : 0;
  const activeSlide = slides[safeSlideIdx];

  const numberLabel = String(index + 1).padStart(2, "0");
  const isPrimarySpotlight = index === 0;

  return (
    <article
      className={`border-2 border-[var(--border)] bg-[var(--surface)] brutal-shadow transition-colors ${
        isPrimarySpotlight ? "lg:border-l-[10px]" : ""
      }`}
    >
      <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-start">
        {/* Left Column: Index + Logo Placeholder + Period */}
        <div className="flex flex-col gap-4 lg:col-span-4">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex border-2 border-[var(--border)] bg-[var(--accent)] px-2.5 py-1 font-mono text-xs font-bold text-[var(--accent-ink)]">
              {numberLabel} {"//"} ROLE
            </span>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              {item.period[language]}
            </span>
          </div>

          <PlaceholderFrame
            label={item.logoPlaceholder}
            aspectClass="aspect-[16/7]"
            compact
          />

          {item.statusNote && (
            <div className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1.5 font-mono text-[11px] font-bold text-[var(--text-primary)]">
              <FileEdit className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{item.statusNote[language]}</span>
            </div>
          )}
        </div>

        {/* Right Column: Title, Org, Narrative, Interactive Details */}
        <div className="flex flex-col justify-between lg:col-span-8">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
              {item.organization}
            </p>
            <h4 className="mt-1.5 font-display text-2xl font-bold uppercase tracking-tight text-[var(--text-primary)] sm:text-3xl">
              {item.position[language]}
            </h4>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              {item.description[language]}
            </p>
          </div>

          <div className="mt-6 border-t-2 border-[var(--border)] pt-4">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-2 border-2 border-[var(--border)] bg-[var(--bg)] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] brutal-interactive hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
            >
              <span>{expanded ? t.experience.hideDetails : t.experience.showDetails}</span>
              {expanded ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-6 grid gap-6 border-2 border-[var(--border)] bg-[var(--bg)] p-5 sm:grid-cols-12">
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--text-primary)] sm:col-span-7">
                    {item.details[language].map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 inline-block h-2 w-2 shrink-0 bg-[var(--accent)] border border-[var(--border)]"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="sm:col-span-5">
                    {activeSlide ? (
                      <div className="border-2 border-[var(--border)] bg-[var(--surface)]">
                        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--surface)]">
                          <Image
                            src={activeSlide.src}
                            alt={activeSlide.caption[language]}
                            fill
                            sizes="(max-width: 640px) 100vw, 280px"
                            className="object-cover object-top"
                          />
                        </div>
                        <div className="border-t-2 border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2">
                          <p className="font-mono text-[11px] leading-snug text-[var(--text-primary)]">
                            {activeSlide.caption[language]}
                          </p>
                          {slides.length > 1 && (
                            <div className="mt-2 flex items-center justify-between border-t border-[var(--border)] pt-2">
                              <span className="font-mono text-[10px] font-bold uppercase text-[var(--text-secondary)]">
                                Slide {safeSlideIdx + 1}/{slides.length}
                              </span>
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setSlideIdx((prev) => (prev - 1 + slides.length) % slides.length)
                                  }
                                  aria-label="Previous slide"
                                  className="inline-flex h-6 w-6 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                                >
                                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setSlideIdx((prev) => (prev + 1) % slides.length)}
                                  aria-label="Next slide"
                                  className="inline-flex h-6 w-6 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                                >
                                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ) : (
                      <PlaceholderFrame
                        label={item.imagePlaceholder}
                        aspectClass="aspect-[4/3]"
                        compact
                      />
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </article>
  );
}
