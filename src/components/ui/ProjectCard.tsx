"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink, ImageIcon } from "lucide-react";
import { ProjectItem } from "@/types/portfolio";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { GithubIcon } from "@/components/ui/GithubIcon";

interface ProjectCardProps {
  project: ProjectItem;
  isSelected: boolean;
  isFeaturedSpan: boolean;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({
  project,
  isSelected,
  isFeaturedSpan,
  onSelect,
}: ProjectCardProps) {
  const { language, t } = usePortfolio();
  const shots = project.screenshots ?? [];
  const [slideIdx, setSlideIdx] = useState(0);
  const safeIdx = shots.length > 0 ? slideIdx % shots.length : 0;
  const currentScreenshot = shots[safeIdx];
  const hasScreenshots = shots.length > 0;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={`group flex flex-col justify-between border-2 border-[var(--border)] transition-colors ${
        isFeaturedSpan ? "md:col-span-2" : ""
      } ${
        isSelected
          ? "bg-[var(--accent)] text-[var(--accent-ink)] brutal-shadow"
          : "bg-[var(--surface)] text-[var(--text-primary)] brutal-shadow-sm hover:bg-[var(--surface-muted)]"
      }`}
    >
      {/* Top Meta Bar */}
      <div>
        <div
          className={`flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border)] px-5 py-3 ${
            isSelected ? "bg-[#101010] text-[#F3F0E8]" : "bg-[var(--bg)] text-[var(--text-primary)]"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-bold">
              {project.number}
            </span>
            <span aria-hidden="true" className="opacity-40">/</span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider">
              {project.categoryLabel[language]}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {hasScreenshots && (
              <span className="inline-flex items-center gap-1 border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-primary)]">
                <ImageIcon className="h-3 w-3" aria-hidden="true" />
                <span>{t.projects.screenshotBadge}</span>
              </span>
            )}
            {project.repoUrl && (
              <span className="inline-flex items-center gap-1 border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-primary)]">
                <GithubIcon className="h-3 w-3" />
                <span>{t.projects.githubConnectedBadge}</span>
              </span>
            )}
            {project.featured && (
              <span className="border border-[var(--border)] bg-[var(--accent)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent-ink)]">
                {t.projects.featuredBadge}
              </span>
            )}
          </div>
        </div>

        {/* Visual Screenshot (only shown when project has documentation screenshots) */}
        <div
          className={`grid gap-5 p-5 ${
            hasScreenshots && isFeaturedSpan ? "lg:grid-cols-12 lg:items-center" : ""
          }`}
        >
          {currentScreenshot && (
            <div className={isFeaturedSpan ? "lg:col-span-5" : ""}>
              <div className="border-2 border-[var(--border)] bg-[var(--bg)]">
                <button
                  type="button"
                  onClick={() => onSelect(project)}
                  aria-label={`${t.projects.viewDetails}: ${project.title[language]}`}
                  className={`relative block w-full overflow-hidden bg-[var(--bg)] cursor-pointer ${
                    isFeaturedSpan ? "aspect-[16/10]" : "aspect-[16/9]"
                  }`}
                >
                  <Image
                    src={currentScreenshot.src}
                    alt={currentScreenshot.caption[language]}
                    fill
                    sizes={
                      isFeaturedSpan
                        ? "(max-width: 1024px) 100vw, 480px"
                        : "(max-width: 768px) 100vw, 560px"
                    }
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>
                {shots.length > 1 && (
                  <div className="flex items-center justify-between border-t-2 border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1.5">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                      {t.projects.slideLabel} {safeIdx + 1}/{shots.length}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setSlideIdx((prev) => (prev - 1 + shots.length) % shots.length)}
                        aria-label="Previous screenshot"
                        className="inline-flex h-6 w-6 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                      >
                        <ChevronLeft className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setSlideIdx((prev) => (prev + 1) % shots.length)}
                        aria-label="Next screenshot"
                        className="inline-flex h-6 w-6 items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] cursor-pointer"
                      >
                        <ChevronRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Content */}
          <div className={hasScreenshots && isFeaturedSpan ? "lg:col-span-7" : ""}>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`font-mono text-[11px] font-bold uppercase tracking-wider ${
                  isSelected ? "text-[var(--accent-ink)]/80" : "text-[var(--text-secondary)]"
                }`}
              >
                {project.projectType[language]}
              </span>
              {project.context && (
                <>
                  <span aria-hidden="true" className="opacity-50">·</span>
                  <span
                    className={`font-mono text-[11px] font-bold ${
                      isSelected ? "text-[var(--accent-ink)]" : "text-[var(--text-primary)]"
                    }`}
                  >
                    {project.context[language]}
                  </span>
                </>
              )}
            </div>

            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
              {project.title[language]}
            </h3>

            <p
              className={`mt-3 text-sm leading-relaxed sm:text-base ${
                isSelected ? "text-[var(--accent-ink)]/90" : "text-[var(--text-secondary)]"
              }`}
            >
              {project.concept[language]}
            </p>

            {project.technicalHighlight && (
              <p
                className={`mt-3 border-l-2 pl-3 font-mono text-xs leading-relaxed ${
                  isSelected
                    ? "border-[var(--border)] text-[var(--accent-ink)]"
                    : "border-[var(--border)] text-[var(--text-primary)]"
                }`}
              >
                {project.technicalHighlight[language]}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Tech Tags & Trigger */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-[var(--border)] px-5 py-4">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className={`border border-[var(--border)] px-2 py-0.5 font-mono text-[11px] font-bold ${
                isSelected
                  ? "bg-[#101010] text-[#F3F0E8]"
                  : "bg-[var(--bg)] text-[var(--text-primary)]"
              }`}
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.projects.viewRepository} — ${project.title[language]}`}
              className={`inline-flex items-center gap-1.5 border-2 border-[var(--border)] px-3 py-2 font-mono text-xs font-bold uppercase tracking-wider brutal-interactive ${
                isSelected
                  ? "bg-[#FFFFFF] text-[var(--accent-ink)]"
                  : "bg-[var(--bg)] text-[var(--text-primary)] hover:bg-[var(--surface-muted)]"
              }`}
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.projects.openLiveDemo} — ${project.title[language]}`}
              className="inline-flex items-center gap-1.5 border-2 border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] brutal-interactive hover:bg-[var(--surface-muted)]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Demo</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => onSelect(project)}
            className={`inline-flex items-center gap-1.5 border-2 border-[var(--border)] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider brutal-interactive cursor-pointer ${
              isSelected
                ? "bg-[#101010] text-[var(--accent)]"
                : "bg-[var(--accent)] text-[var(--accent-ink)]"
            }`}
          >
            <span>{t.projects.viewDetails}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
