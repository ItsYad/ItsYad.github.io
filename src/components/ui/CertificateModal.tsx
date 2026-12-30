"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, FileCheck2, X } from "lucide-react";
import { CertificateItem } from "@/types/portfolio";
import { usePortfolio } from "@/components/providers/PortfolioProvider";

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const { language, t } = usePortfolio();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!certificate) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [certificate, onClose]);

  const fileHref = certificate?.pdfPath ?? certificate?.imagePath ?? "#";
  const fileLabel = certificate?.pdfPath
    ? t.achievements.openOriginalPdf
    : t.achievements.openOriginalImage;

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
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
                  {certificate.number}
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-wider">
                  {certificate.categoryLabel[language]}
                </span>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label={t.achievements.closeCertificateModal}
                className="inline-flex h-9 w-9 items-center justify-center border-2 border-[var(--border)] bg-[#FFFFFF] text-[var(--accent-ink)] hover:bg-[#101010] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-6 p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                    {certificate.issuer} · {certificate.date[language]}
                  </p>
                  <h3
                    id="certificate-modal-title"
                    className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl"
                  >
                    {certificate.title[language]}
                  </h3>
                </div>

                <a
                  href={fileHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 border-2 border-[var(--border)] bg-[var(--accent)] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-ink)] brutal-shadow-sm brutal-interactive"
                >
                  <span>{fileLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Certificate Preview */}
              <div className="relative aspect-[16/11] w-full overflow-hidden border-2 border-[var(--border)] bg-[var(--bg)] p-2 sm:p-4">
                <Image
                  src={certificate.imagePath}
                  alt={certificate.title[language]}
                  fill
                  sizes="(max-width: 1024px) 95vw, 850px"
                  className="object-contain p-2"
                />
              </div>

              {/* Metadata Grid */}
              <div className="grid gap-4 border-2 border-[var(--border)] bg-[var(--bg)] p-5 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                    {t.achievements.issuerLabel}
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-[var(--text-primary)]">
                    {certificate.issuer}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                    {t.achievements.roleLabel}
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-[var(--text-primary)]">
                    {certificate.role[language]}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                    {t.achievements.dateLabel}
                  </p>
                  <p className="mt-1 font-mono text-xs font-bold text-[var(--text-primary)]">
                    {certificate.date[language]}
                  </p>
                </div>

                {certificate.credentialNumber && (
                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                      {t.achievements.credentialIdLabel}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[var(--text-primary)] break-all">
                      <FileCheck2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{certificate.credentialNumber}</span>
                    </p>
                  </div>
                )}

                <div className="border-t border-[var(--border)] pt-3 sm:col-span-2">
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {certificate.summary[language]}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
