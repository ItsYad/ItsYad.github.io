"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Film, Images } from "lucide-react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import {
  documentationCategories,
  documentationCollections,
} from "@/data/documentation";
import {
  DocumentationCategoryId,
  DocumentationCollection,
} from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { DocumentationModal } from "@/components/ui/DocumentationModal";

function GalleryAlbumCard({
  doc,
  onOpenModal,
}: {
  doc: DocumentationCollection;
  onOpenModal: (collection: DocumentationCollection) => void;
}) {
  const { language, t } = usePortfolio();
  const [slideIdx, setSlideIdx] = useState(0);

  const slides = doc.slides;
  const safeIdx = slides.length > 0 ? slideIdx % slides.length : 0;
  const activeSlide = slides[safeIdx];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col justify-between border-2 border-[var(--border)] bg-[var(--surface)] brutal-shadow-sm transition-colors hover:bg-[var(--surface-muted)]"
    >
      <div>
        <div className="flex items-center justify-between gap-2 border-b-2 border-[var(--border)] bg-[var(--bg)] px-4 py-2.5">
          <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
            {doc.number} {"//"} {doc.categoryLabel[language]}
          </span>
          <span className="font-mono text-[11px] font-bold text-[var(--text-secondary)]">
            {doc.period[language]}
          </span>
        </div>

        {/* Inline Slide Viewer */}
        <div className="border-b-2 border-[var(--border)] bg-[var(--bg)]">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#101010]">
            {activeSlide?.type === "video" ? (
              <video
                key={activeSlide.src}
                src={activeSlide.src}
                controls
                playsInline
                className="h-full w-full object-contain"
              />
            ) : (
              <button
                type="button"
                onClick={() => onOpenModal(doc)}
                aria-label={`${t.achievements.openGallery}: ${doc.title[language]}`}
                className="group relative block h-full w-full cursor-pointer"
              >
                <Image
                  src={activeSlide?.src ?? doc.coverImage}
                  alt={activeSlide?.caption[language] ?? doc.title[language]}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>
            )}

            <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 border-2 border-[var(--border)] bg-[var(--accent)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[var(--accent-ink)]">
              {activeSlide?.type === "video" ? (
                <Film className="h-3 w-3" aria-hidden="true" />
              ) : (
                <Images className="h-3 w-3" aria-hidden="true" />
              )}
              <span>
                {safeIdx + 1}/{slides.length}
              </span>
            </span>
          </div>

          {/* Caption + Slide Controls when > 1 */}
          <div className="flex items-center justify-between gap-2 border-t-2 border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2">
            <p className="truncate font-mono text-[11px] text-[var(--text-primary)]">
              {activeSlide?.caption[language] ?? doc.title[language]}
            </p>
            {slides.length > 1 && (
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    setSlideIdx((prev) => (prev - 1 + slides.length) % slides.length)
                  }
                  aria-label="Previous slide"
                  className="inline-flex h-7 w-7 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setSlideIdx((prev) => (prev + 1) % slides.length)}
                  aria-label="Next slide"
                  className="inline-flex h-7 w-7 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                >
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="p-5">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
            {doc.organization}
          </p>
          <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-[var(--text-primary)]">
            {doc.title[language]}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {doc.summary[language]}
          </p>
        </div>
      </div>

      <div className="border-t-2 border-[var(--border)] px-5 py-3.5">
        <button
          type="button"
          onClick={() => onOpenModal(doc)}
          className="inline-flex w-full items-center justify-center gap-2 border-2 border-[var(--border)] bg-[var(--accent)] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-ink)] brutal-interactive cursor-pointer"
        >
          <Images className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {t.achievements.openGallery} ({slides.length} {t.achievements.itemsUnit})
          </span>
        </button>
      </div>
    </motion.article>
  );
}

export function Gallery() {
  const { language, t } = usePortfolio();
  const [activeDocCategory, setActiveDocCategory] =
    useState<DocumentationCategoryId>("all");
  const [modalDocCollection, setModalDocCollection] =
    useState<DocumentationCollection | null>(null);

  const filteredDocs = useMemo(() => {
    if (activeDocCategory === "all") return documentationCollections;
    return documentationCollections.filter(
      (doc) => doc.category === activeDocCategory
    );
  }, [activeDocCategory]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="border-b-2 border-[var(--border)] bg-[var(--surface-muted)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="gallery-heading">
          <SectionHeading
            number={t.gallery.sectionNumber}
            eyebrow={t.gallery.eyebrow}
            headline={t.gallery.headline}
            intro={t.gallery.intro}
          />
        </div>

        {/* Category Filters & Count */}
        <Reveal className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {documentationCategories.map((cat) => {
              const isActive = activeDocCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveDocCategory(cat.id)}
                  aria-pressed={isActive}
                  className={`border-2 border-[var(--border)] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[var(--accent)] text-[var(--accent-ink)] brutal-shadow-sm"
                      : "bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--bg)]"
                  }`}
                >
                  {cat.label[language]}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
            {filteredDocs.length} {t.achievements.docsCountSuffix}
          </p>
        </Reveal>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredDocs.map((doc) => (
              <GalleryAlbumCard
                key={doc.id}
                doc={doc}
                onOpenModal={setModalDocCollection}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      <DocumentationModal
        collection={modalDocCollection}
        onClose={() => setModalDocCollection(null)}
      />
    </section>
  );
}
