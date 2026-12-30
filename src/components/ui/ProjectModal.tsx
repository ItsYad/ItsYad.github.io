"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Lock,
  Info,
  ExternalLink,
  Layers,
  CheckCircle2,
  Terminal,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { ProjectItem } from "@/types/portfolio";
import { usePortfolio } from "@/components/providers/PortfolioProvider";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { language, t } = usePortfolio();
  const [shotState, setShotState] = useState<{ id: string; idx: number }>({
    id: "",
    idx: 0,
  });
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const shotIdx = project && shotState.id === project.id ? shotState.idx : 0;

  const setShotIdx = (updater: (prev: number) => number) => {
    if (!project) return;
    setShotState((prev) => {
      const current = prev.id === project.id ? prev.idx : 0;
      return { id: project.id, idx: updater(current) };
    });
  };

  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  const shots = project?.screenshots ?? [];
  const activeShot = shots[shotIdx];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-xs sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto border-2 border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] brutal-shadow"
          >
            {/* Header Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b-2 border-[var(--border)] bg-[var(--accent)] px-5 py-4 text-[var(--accent-ink)]">
              <div className="flex items-center gap-3">
                <span className="border border-[var(--border)] bg-[#101010] px-2 py-0.5 font-mono text-xs font-bold text-[var(--accent)]">
                  {project.number}
                </span>
                <span className="font-mono text-xs font-bold uppercase tracking-wider">
                  {project.categoryLabel[language]}
                </span>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label={t.projects.closeModal}
                className="inline-flex h-9 w-9 items-center justify-center border-2 border-[var(--border)] bg-[#FFFFFF] text-[#151817] hover:bg-[#101010] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-6 p-6 sm:p-8">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                  {project.projectType[language]}
                  {project.context ? ` · ${project.context[language]}` : ""}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl"
                >
                  {project.title[language]}
                </h3>
              </div>

              {/* Real Screenshots Gallery (hidden if project has no documentation images) */}
              {activeShot && (
                <div className="border-2 border-[var(--border)] bg-[var(--bg)]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={activeShot.src}
                      alt={activeShot.caption[language]}
                      fill
                      sizes="(max-width: 1024px) 95vw, 760px"
                      className="object-contain p-1"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-[var(--border)] bg-[var(--surface-muted)] px-4 py-2.5">
                    <p className="font-mono text-xs text-[var(--text-primary)]">
                      {activeShot.caption[language]}
                    </p>
                    {shots.length > 1 && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setShotIdx((prev) => (prev - 1 + shots.length) % shots.length)
                          }
                          aria-label="Previous screenshot"
                          className="inline-flex h-7 w-7 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="font-mono text-[11px] font-bold">
                          {t.projects.slideLabel} {shotIdx + 1}/{shots.length}
                        </span>
                        <button
                          type="button"
                          onClick={() => setShotIdx((prev) => (prev + 1) % shots.length)}
                          aria-label="Next screenshot"
                          className="inline-flex h-7 w-7 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                        >
                          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Concept + Tech & Role */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="border-2 border-[var(--border)] bg-[var(--bg)] p-5">
                  <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                    {t.projects.modalConceptLabel}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-primary)] sm:text-base">
                    {project.concept[language]}
                  </p>
                  {project.technicalHighlight && (
                    <p className="mt-3 border-l-2 border-[var(--border)] pl-3 font-mono text-xs text-[var(--text-primary)]">
                      {project.technicalHighlight[language]}
                    </p>
                  )}
                </div>

                <div className="space-y-4 border-2 border-[var(--border)] bg-[var(--bg)] p-5">
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                      {t.projects.modalTechLabel}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs font-bold text-[var(--text-primary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-[var(--border)] pt-4">
                    <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                      {t.projects.modalRoleLabel}
                    </p>
                    <p className="mt-1.5 font-mono text-xs font-bold text-[var(--text-primary)]">
                      {project.role
                        ? project.role[language]
                        : project.rolePlaceholder[language]}
                    </p>
                  </div>

                  <div className="border-t border-[var(--border)] pt-4">
                    <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                      {t.projects.modalOwnershipLabel}
                    </p>
                    <p className="mt-1.5 flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{project.ownershipNote[language]}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Deep Code Analysis: Features, Architecture & Verified Endpoints/Modules */}
              {(project.features || project.architectureNotes || project.endpointsOrModules) && (
                <div className="space-y-4 border-2 border-[var(--border)] bg-[var(--bg)] p-5">
                  {project.features && (
                    <div>
                      <p className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.projects.modalFeaturesLabel}</span>
                      </p>
                      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--text-primary)]">
                        {project.features[language].map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 inline-block h-1.5 w-1.5 shrink-0 bg-[var(--accent)] border border-[var(--border)]"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.architectureNotes && (
                    <div className="border-t border-[var(--border)] pt-4">
                      <p className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.projects.modalArchitectureLabel}</span>
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.architectureNotes[language]}
                      </p>
                    </div>
                  )}

                  {project.endpointsOrModules && project.endpointsOrModules.length > 0 && (
                    <div className="border-t border-[var(--border)] pt-4">
                      <p className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                        <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.projects.modalEndpointsLabel}</span>
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {project.endpointsOrModules.map((ep) => (
                          <code
                            key={ep}
                            className="border border-[var(--border)] bg-[var(--surface)] px-2 py-1 font-mono text-[11px] font-bold text-[var(--text-primary)]"
                          >
                            {ep}
                          </code>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Repository & Demo Links */}
              <div className="border-2 border-[var(--border)] bg-[var(--surface-muted)] p-5">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-primary)]">
                  {t.projects.modalLinksLabel}
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border-2 border-[var(--border)] bg-[var(--accent)] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-ink)] brutal-shadow-sm brutal-interactive"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      <span>{t.projects.viewRepository}</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="inline-flex items-center gap-2 border-2 border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-mono text-xs font-bold text-[var(--text-secondary)] opacity-75 cursor-not-allowed"
                    >
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{project.repoPlaceholder[language]}</span>
                    </button>
                  )}

                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border-2 border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] brutal-shadow-sm brutal-interactive hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.projects.openLiveDemo}</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="inline-flex items-center gap-2 border-2 border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-mono text-xs font-bold text-[var(--text-secondary)] opacity-75 cursor-not-allowed"
                    >
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{project.demoPlaceholder[language]}</span>
                    </button>
                  )}
                </div>
                {(!project.repoUrl || !project.demoUrl) && (
                  <p className="mt-2.5 text-xs text-[var(--text-secondary)]">
                    {t.projects.placeholderDisabledNote}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
