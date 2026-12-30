"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { ProjectCategoryId, ProjectItem } from "@/types/portfolio";
import { projectCategories, projectsData } from "@/data/projects";
import { profileData } from "@/data/profile";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { Reveal } from "@/components/ui/Reveal";

export function Projects() {
  const { language, t } = usePortfolio();
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryId>("all");
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projectsData[0].id);
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);

  const [showAll, setShowAll] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return projectsData;
    return projectsData.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  // Di tab "semua", tampilkan 6 proyek dulu (yang featured di depan)
  const limited = activeCategory === "all" && !showAll;
  const visibleProjects = limited
    ? [...filteredProjects].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))).slice(0, 6)
    : filteredProjects;

  const handleOpenProject = (project: ProjectItem) => {
    setSelectedProjectId(project.id);
    setModalProject(project);
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b-2 border-[var(--border)] bg-[var(--bg)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="projects-heading">
          <SectionHeading
            number={t.projects.sectionNumber}
            eyebrow={t.projects.eyebrow}
            headline={t.projects.headline}
            intro={t.projects.intro}
          />
        </div>

        {/* Filter Controls Bar */}
        <Reveal className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {projectCategories.map((cat) => {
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
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              {filteredProjects.length} {t.projects.countSuffix}
            </p>
            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] brutal-shadow-sm brutal-interactive hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>@{profileData.githubHandle}</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        {/* Asymmetric Bento / Editorial Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isSelected={selectedProjectId === project.id}
                isFeaturedSpan={activeCategory === "all" && Boolean(project.featured)}
                onSelect={handleOpenProject}
              />
            ))}
          </AnimatePresence>
        </div>

        {activeCategory === "all" && filteredProjects.length > 6 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              aria-expanded={showAll}
              onClick={() => setShowAll((v) => !v)}
              className="min-h-12 cursor-pointer rounded-full border border-[var(--text-primary)] px-7"
            >
              {showAll
                ? language === "id" ? "Tampilkan lebih sedikit" : "Show fewer"
                : language === "id" ? `Lihat semua ${filteredProjects.length} proyek` : `See all ${filteredProjects.length} projects`}
            </button>
          </div>
        )}
      </div>

      <ProjectModal project={modalProject} onClose={() => setModalProject(null)} />
    </section>
  );
}
