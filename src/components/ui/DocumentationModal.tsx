"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Film, ImageIcon, X } from "lucide-react";
import { DocumentationCollection } from "@/types/portfolio";
import { usePortfolio } from "@/components/providers/PortfolioProvider";

interface DocumentationModalProps {
  collection: DocumentationCollection | null;
  onClose: () => void;
}

export function DocumentationModal({ collection, onClose }: DocumentationModalProps) {
  const { language, t } = usePortfolio();
  const [slideState, setSlideState] = useState<{ id: string; idx: number }>({
    id: "",
    idx: 0,
  });
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const slideIdx =
    collection && slideState.id === collection.id ? slideState.idx : 0;

  const setSlideIdx = (updater: React.SetStateAction<number>) => {
    if (!collection) return;
    setSlideState((prev) => {
      const current = prev.id === collection.id ? prev.idx : 0;
      const next = typeof updater === "function" ? updater(current) : updater;
      return { id: collection.id, idx: next };
    });
  };

  useEffect(() => {
    if (!collection) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        setSlideState((prev) => {
          const cur = prev.id === collection.id ? prev.idx : 0;
          return { id: collection.id, idx: (cur + 1) % collection.slides.length };
        });
      }
      if (e.key === "ArrowLeft") {
        setSlideState((prev) => {
          const cur = prev.id === collection.id ? prev.idx : 0;
          return {
            id: collection.id,
            idx: (cur - 1 + collection.slides.length) % collection.slides.length,
          };
        });
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [collection, onClose]);

  const activeSlide = collection?.slides[slideIdx];

  return (
    <AnimatePresence>
      {collection && activeSlide && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="documentation-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-xs sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90dvh] w-full max-w-4xl overflow-y-auto border-2 border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] brutal-shadow"
          >
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b-2 border-[var(--border)] bg-[var(--accent)] px-5 py-4 text-[var(--accent-ink)]">
              <div className="flex items-center gap-3">
                <span className="border border-[var(--border)] bg-[#101010] px-2 py-0.5 font-mono text-xs font-bold text-[var(--accent)]">
                  {collection.number}
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-wider">
                  {collection.categoryLabel[language]}
                </span>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label={t.achievements.closeGallery}
                className="inline-flex h-9 w-9 items-center justify-center border-2 border-[var(--border)] bg-[#FFFFFF] text-[#151817] hover:bg-[#101010] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-5 p-6 sm:p-8">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                  {collection.organization} · {collection.period[language]}
                </p>
                <h3
                  id="documentation-modal-title"
                  className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl"
                >
                  {collection.title[language]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {collection.summary[language]}
                </p>
              </div>

              {/* Active Slide Viewer */}
              <div className="border-2 border-[var(--border)] bg-[var(--bg)]">
                <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden p-2">
                  {activeSlide.type === "video" ? (
                    <video
                      key={activeSlide.src}
                      src={activeSlide.src}
                      controls
                      preload="metadata"
                      className="max-h-full max-w-full border border-[var(--border)] bg-black"
                    />
                  ) : (
                    <Image
                      src={activeSlide.src}
                      alt={activeSlide.caption[language]}
                      fill
                      sizes="(max-width: 1024px) 95vw, 850px"
                      className="object-contain p-2"
                    />
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-[var(--border)] bg-[var(--surface-muted)] px-4 py-3">
                  <p className="text-xs font-medium text-[var(--text-primary)] sm:text-sm">
                    {activeSlide.caption[language]}
                  </p>

                  {collection.slides.length > 1 && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIdx(
                            (prev) =>
                              (prev - 1 + collection.slides.length) %
                              collection.slides.length
                          )
                        }
                        aria-label="Previous slide"
                        className="inline-flex h-8 w-8 items-center justify-center border-2 border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span className="font-mono text-xs font-bold">
                        {slideIdx + 1} / {collection.slides.length}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIdx((prev) => (prev + 1) % collection.slides.length)
                        }
                        aria-label="Next slide"
                        className="inline-flex h-8 w-8 items-center justify-center border-2 border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Thumbnail Strip */}
              {collection.slides.length > 1 && (
                <div className="flex flex-wrap gap-2">
                  {collection.slides.map((slide, idx) => {
                    const isSelected = idx === slideIdx;
                    return (
                      <button
                        key={slide.src}
                        type="button"
                        onClick={() => setSlideIdx(idx)}
                        className={`inline-flex items-center gap-1.5 border-2 border-[var(--border)] px-2.5 py-1.5 font-mono text-xs font-bold cursor-pointer ${
                          isSelected
                            ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                            : "bg-[var(--bg)] text-[var(--text-primary)] hover:bg-[var(--surface-muted)]"
                        }`}
                      >
                        {slide.type === "video" ? (
                          <Film className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{String(idx + 1).padStart(2, "0")}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
