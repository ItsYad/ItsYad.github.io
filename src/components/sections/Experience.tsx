"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Briefcase, ChevronLeft, ChevronRight, Images } from "lucide-react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import {
  entrepreneurshipVentures,
  majorExperiences,
  secondaryExperiences,
} from "@/data/experiences";
import { DocumentationCollection, EntrepreneurshipVenture } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ExperienceItem } from "@/components/ui/ExperienceItem";
import { DocumentationModal } from "@/components/ui/DocumentationModal";

function EntrepreneurshipCard({
  venture,
  index,
  onOpenModal,
}: {
  venture: EntrepreneurshipVenture;
  index: number;
  onOpenModal: (collection: DocumentationCollection) => void;
}) {
  const { language, t } = usePortfolio();
  const [slideIdx, setSlideIdx] = useState(0);
  const slides = venture.slides;
  const safeIdx = slides.length > 0 ? slideIdx % slides.length : 0;
  const currentSlide = slides[safeIdx];

  const handleOpenAlbum = () => {
    onOpenModal({
      id: venture.id,
      number: String(index + 1).padStart(2, "0"),
      category: "entrepreneurship",
      categoryLabel: {
        id: "Kewirausahaan & Bisnis",
        en: "Entrepreneurship & Ventures",
      },
      title: venture.title,
      organization: venture.organization,
      period: venture.period,
      summary: venture.summary,
      coverImage: slides[0]?.src ?? "",
      slides,
    });
  };

  return (
    <article className="flex flex-col justify-between border-2 border-[var(--border)] bg-[var(--surface)] brutal-shadow-sm transition-colors hover:bg-[var(--surface-muted)]">
      <div>
        <div className="flex items-center justify-between gap-2 border-b-2 border-[var(--border)] bg-[var(--bg)] px-4 py-2.5">
          <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
            {String(index + 1).padStart(2, "0")} {"//"} VENTURE
          </span>
          <span className="font-mono text-[11px] font-bold text-[var(--text-secondary)]">
            {venture.period[language]}
          </span>
        </div>

        {/* Inline Slide Image */}
        {currentSlide && (
          <div className="border-b-2 border-[var(--border)] bg-[var(--bg)]">
            <button
              type="button"
              onClick={handleOpenAlbum}
              aria-label={`${t.achievements.openGallery}: ${venture.title[language]}`}
              className="group relative block aspect-[4/3] w-full overflow-hidden bg-[var(--bg)] cursor-pointer"
            >
              <Image
                src={currentSlide.src}
                alt={currentSlide.caption[language]}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 border-2 border-[var(--border)] bg-[var(--accent)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[var(--accent-ink)]">
                <Images className="h-3 w-3" aria-hidden="true" />
                <span>
                  {safeIdx + 1}/{slides.length}
                </span>
              </span>
            </button>

            <div className="flex items-center justify-between gap-2 border-t-2 border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2">
              <p className="truncate font-mono text-[11px] text-[var(--text-primary)]">
                {currentSlide.caption[language]}
              </p>
              {slides.length > 1 && (
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setSlideIdx((prev) => (prev - 1 + slides.length) % slides.length)}
                    aria-label="Previous venture slide"
                    className="inline-flex h-7 w-7 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIdx((prev) => (prev + 1) % slides.length)}
                    aria-label="Next venture slide"
                    className="inline-flex h-7 w-7 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                  >
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="p-5">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
            {venture.organization}
          </p>
          <h4 className="mt-1.5 font-display text-xl font-bold uppercase leading-snug text-[var(--text-primary)]">
            {venture.title[language]}
          </h4>
          <p className="mt-1.5 font-mono text-xs font-bold text-[var(--text-primary)]">
            {venture.role[language]}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {venture.summary[language]}
          </p>
          <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[var(--text-primary)]">
            {venture.highlights[language].map((pt, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 border border-[var(--border)] bg-[var(--accent)]"
                />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t-2 border-[var(--border)] px-5 py-3.5">
        <button
          type="button"
          onClick={handleOpenAlbum}
          className="inline-flex w-full items-center justify-center gap-2 border-2 border-[var(--border)] bg-[var(--accent)] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-ink)] brutal-interactive cursor-pointer"
        >
          <Images className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.achievements.openGallery}</span>
        </button>
      </div>
    </article>
  );
}

export function Experience() {
  const { language, t } = usePortfolio();
  const [modalDoc, setModalDoc] = useState<DocumentationCollection | null>(null);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b-2 border-[var(--border)] bg-[var(--surface-muted)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="experience-heading">
          <SectionHeading
            number={t.experience.sectionNumber}
            eyebrow={t.experience.eyebrow}
            headline={t.experience.headline}
            intro={t.experience.intro}
          />
        </div>

        {/* 02.A // Major Leadership Roles */}
        <div className="mb-16">
          <Reveal className="mb-6 flex items-center gap-3">
            <span className="border-2 border-[var(--border)] bg-[var(--bg)] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
              02.A {"//"} FOCUS
            </span>
            <h3 className="font-display text-xl font-bold uppercase tracking-tight text-[var(--text-primary)] sm:text-2xl">
              {t.experience.majorTitle}
            </h3>
          </Reveal>

          <div className="space-y-8">
            {majorExperiences.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <ExperienceItem item={item} index={idx} />
              </Reveal>
            ))}
          </div>
        </div>

        {/* 02.B // Entrepreneurship & Student Ventures (Starling HMTC, Lapola HMTC, Lapola BEM FTEIC) */}
        <div className="mb-16 border-t-2 border-[var(--border)] pt-14">
          <Reveal className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 border-2 border-[var(--border)] bg-[var(--accent)] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-ink)]">
                <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                <span>02.B {"//"} WIRAUSAHA</span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-tight text-[var(--text-primary)] sm:text-3xl">
                {t.experience.entrepreneurshipTitle}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {t.experience.entrepreneurshipSubtitle}
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {entrepreneurshipVentures.map((venture, idx) => (
              <Reveal key={venture.id} delay={idx * 0.05}>
                <EntrepreneurshipCard
                  venture={venture}
                  index={idx}
                  onOpenModal={setModalDoc}
                />
              </Reveal>
            ))}
          </div>
        </div>

        {/* 02.C // Secondary Organizations & Committees with Documentation */}
        <div className="border-t-2 border-[var(--border)] pt-14">
          <Reveal className="mb-6 flex items-center gap-3">
            <span className="border-2 border-[var(--border)] bg-[var(--bg)] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
              02.C {"//"} TRACK RECORD
            </span>
            <h3 className="font-display text-xl font-bold uppercase tracking-tight text-[var(--text-primary)] sm:text-2xl">
              {t.experience.secondaryTitle}
            </h3>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {secondaryExperiences.map((item, idx) => {
              const media = item.media ?? [];
              const firstImage = media.find((m) => m.type === "image");

              return (
                <Reveal key={item.id} delay={idx * 0.03} className="h-full">
                  <article className="flex h-full flex-col justify-between border-2 border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:bg-[var(--bg)]">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                          {item.organization}
                        </span>
                        <span className="shrink-0 border border-[var(--border)] bg-[var(--accent)] px-2 py-0.5 font-mono text-[11px] font-bold text-[var(--accent-ink)]">
                          {item.period[language]}
                        </span>
                      </div>

                      <h4 className="mt-2 font-display text-lg font-bold uppercase tracking-tight text-[var(--text-primary)]">
                        {item.position[language]}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {item.note[language]}
                      </p>
                    </div>

                    {media.length > 0 && (
                      <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
                        {firstImage && (
                          <div className="relative h-10 w-14 shrink-0 overflow-hidden border border-[var(--border)] bg-[var(--bg)]">
                            <Image
                              src={firstImage.src}
                              alt={item.organization}
                              fill
                              sizes="56px"
                              className="object-cover object-top"
                            />
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            setModalDoc({
                              id: `exp-${item.id}`,
                              number: String(idx + 1).padStart(2, "0"),
                              category: "campus",
                              categoryLabel: {
                                id: "Bukti Dokumentasi",
                                en: "Documentation Proof",
                              },
                              title: {
                                id: `${item.organization} — ${item.position.id}`,
                                en: `${item.organization} — ${item.position.en}`,
                              },
                              organization: item.organization,
                              period: item.period,
                              summary: item.note,
                              coverImage: firstImage?.src ?? media[0].src,
                              slides: media,
                            })
                          }
                          className="inline-flex flex-1 items-center justify-center gap-1.5 border-2 border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                        >
                          <Images className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {t.experience.viewDocs} ({media.length})
                          </span>
                        </button>
                      </div>
                    )}
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      <DocumentationModal collection={modalDoc} onClose={() => setModalDoc(null)} />
    </section>
  );
}
