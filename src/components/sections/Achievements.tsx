"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Eye,
  FileCheck2,
} from "lucide-react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import {
  achievementsData,
  certificateCategories,
  certificatesData,
} from "@/data/achievements";
import {
  CertificateCategoryId,
  CertificateItem,
} from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";
import { CertificateModal } from "@/components/ui/CertificateModal";

export function Achievements() {
  const { language, t } = usePortfolio();
  const [openCertificateId, setOpenCertificateId] = useState<string | null>(
    achievementsData[0].id
  );
  const [activeCategory, setActiveCategory] = useState<CertificateCategoryId>("all");
  const [modalCertificate, setModalCertificate] = useState<CertificateItem | null>(null);

  const toggleCertificate = (id: string) => {
    setOpenCertificateId((prev) => (prev === id ? null : id));
  };

  const filteredCertificates = useMemo(() => {
    if (activeCategory === "all") return certificatesData;
    return certificatesData.filter((cert) => cert.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="border-b-2 border-[var(--border)] bg-[var(--bg)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="achievements-heading">
          <SectionHeading
            number={t.achievements.sectionNumber}
            eyebrow={t.achievements.eyebrow}
            headline={t.achievements.headline}
            intro={t.achievements.intro}
          />
        </div>

        {/* Major Milestones */}
        <div className="space-y-6">
          {achievementsData.map((item, idx) => {
            const isOpen = openCertificateId === item.id;
            return (
              <Reveal key={item.id} delay={idx * 0.06}>
                <article className="border-2 border-[var(--border)] bg-[var(--surface)] brutal-shadow">
                  <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
                    {/* Number & Icon */}
                    <div className="flex items-center gap-4 lg:col-span-3">
                      <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center border-2 border-[var(--border)] bg-[var(--accent)] font-display text-2xl font-bold text-[var(--accent-ink)] brutal-shadow-sm">
                        {item.number}
                      </span>
                      <div>
                        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                          {item.issuer}
                        </p>
                        <p className="mt-1 font-mono text-xs font-bold text-[var(--text-primary)]">
                          {item.dateOrYear[language]}
                        </p>
                      </div>
                    </div>

                    {/* Title & Description */}
                    <div className="lg:col-span-6">
                      <div className="flex flex-wrap items-center gap-2">
                        <Award
                          className="h-4 w-4 shrink-0 text-[var(--text-primary)]"
                          aria-hidden="true"
                        />
                        <h3 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                          {item.title[language]}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                        {item.detail[language]}
                      </p>
                    </div>

                    {/* Toggle Evidence */}
                    <div className="flex lg:col-span-3 lg:justify-end">
                      <button
                        type="button"
                        onClick={() => toggleCertificate(item.id)}
                        aria-expanded={isOpen}
                        className="inline-flex items-center gap-2 border-2 border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] brutal-interactive hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                      >
                        <span>
                          {item.imagePath
                            ? isOpen
                              ? t.achievements.hideEvidencePhoto
                              : t.achievements.viewEvidencePhoto
                            : isOpen
                              ? t.achievements.hideCertificatePlaceholder
                              : t.achievements.viewCertificatePlaceholder}
                        </span>
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden border-t-2 border-[var(--border)] bg-[var(--bg)]"
                      >
                        <div className="p-6 sm:p-8">
                          {item.imagePath ? (
                            <div className="relative mx-auto aspect-[16/10] max-w-2xl overflow-hidden border-2 border-[var(--border)] bg-[var(--surface)] p-2">
                              <Image
                                src={item.imagePath}
                                alt={item.title[language]}
                                fill
                                sizes="(max-width: 768px) 95vw, 672px"
                                className="object-contain p-2"
                              />
                            </div>
                          ) : (
                            <PlaceholderFrame
                              label={item.certificatePlaceholder}
                              aspectClass="aspect-[21/9]"
                              tag={`${item.number} // EVIDENCE`}
                            />
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Verified Certificates Gallery */}
        <div className="mt-20 border-t-2 border-[var(--border)] pt-16">
          <Reveal className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--text-primary)]">
                <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>05.2 // CREDENTIALS ARCHIVE</span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-tight text-[var(--text-primary)] sm:text-3xl">
                {t.achievements.certificatesTitle}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {t.achievements.certificatesSubtitle}
              </p>
            </div>

            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              {filteredCertificates.length} {t.achievements.certificatesCountSuffix}
            </p>
          </Reveal>

          {/* Category Filters */}
          <Reveal className="mb-8 flex flex-wrap gap-2">
            {certificateCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  aria-pressed={isActive}
                  className={`border-2 border-[var(--border)] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[var(--accent)] text-[var(--accent-ink)] brutal-shadow-sm"
                      : "bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--surface-muted)]"
                  }`}
                >
                  {cat.label[language]}
                </button>
              );
            })}
          </Reveal>

          {/* Certificates Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredCertificates.map((cert) => {
                const fileHref = cert.pdfPath ?? cert.imagePath;
                const fileLabel = cert.pdfPath
                  ? t.achievements.openOriginalPdf
                  : t.achievements.openOriginalImage;

                return (
                  <motion.article
                    key={cert.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col justify-between border-2 border-[var(--border)] bg-[var(--surface)] brutal-shadow-sm transition-colors hover:bg-[var(--surface-muted)]"
                  >
                    <div>
                      {/* Top Meta Strip */}
                      <div className="flex items-center justify-between gap-2 border-b-2 border-[var(--border)] bg-[var(--bg)] px-4 py-2.5">
                        <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
                          {cert.number} {"//"} {cert.categoryLabel[language]}
                        </span>
                        <span className="font-mono text-[11px] font-bold text-[var(--text-secondary)]">
                          {cert.date[language]}
                        </span>
                      </div>

                      {/* Visual Thumbnail */}
                      <button
                        type="button"
                        onClick={() => setModalCertificate(cert)}
                        aria-label={`${t.achievements.previewCertificate}: ${cert.title[language]}`}
                        className="group relative block aspect-[16/10] w-full overflow-hidden border-b-2 border-[var(--border)] bg-[var(--bg)] p-2 cursor-pointer"
                      >
                        <Image
                          src={cert.imagePath}
                          alt={cert.title[language]}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 border-2 border-[var(--border)] bg-[var(--accent)] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent-ink)] opacity-90 transition-opacity group-hover:opacity-100">
                          <Eye className="h-3 w-3" aria-hidden="true" />
                          <span>{t.achievements.previewCertificate}</span>
                        </span>
                      </button>

                      {/* Content */}
                      <div className="p-5">
                        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                          {cert.issuer}
                        </p>
                        <h4 className="mt-1.5 font-display text-lg font-bold leading-snug text-[var(--text-primary)]">
                          {cert.title[language]}
                        </h4>
                        <p className="mt-2 font-mono text-xs font-bold text-[var(--text-primary)]">
                          {cert.role[language]}
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {cert.summary[language]}
                        </p>
                        {cert.credentialNumber && (
                          <p className="mt-3 inline-block max-w-full truncate border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--text-secondary)]">
                            ID: {cert.credentialNumber}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Card Actions */}
                    <div className="flex items-center justify-between gap-2 border-t-2 border-[var(--border)] px-5 py-3.5">
                      <button
                        type="button"
                        onClick={() => setModalCertificate(cert)}
                        className="inline-flex items-center gap-1.5 border-2 border-[var(--border)] bg-[var(--accent)] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-ink)] brutal-interactive cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.achievements.previewCertificate}</span>
                      </button>

                      <a
                        href={fileHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border-2 border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] brutal-interactive hover:bg-[var(--surface-muted)]"
                      >
                        <span>{fileLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <CertificateModal
        certificate={modalCertificate}
        onClose={() => setModalCertificate(null)}
      />
    </section>
  );
}
