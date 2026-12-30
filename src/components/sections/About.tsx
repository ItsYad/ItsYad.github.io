"use client";

import React from "react";
import Image from "next/image";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { profileData } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function About() {
  const { language, t } = usePortfolio();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b-2 border-[var(--border)] bg-[var(--bg)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="about-heading">
          <SectionHeading
            number={t.about.sectionNumber}
            eyebrow={t.about.eyebrow}
            headline={t.about.headline}
          />
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Visual + Timeline Overview */}
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div className="border-2 border-[var(--border)] bg-[var(--surface)] brutal-shadow overflow-hidden">
                <div className="relative aspect-[4/5] w-full bg-[var(--surface-muted)]">
                  <Image
                    src="/images/profile/about-editorial.jpg"
                    alt={`${profileData.displayName} — Editorial Portrait`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover object-top"
                  />
                  <div className="absolute left-3 top-3 border-2 border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--text-primary)]">
                    01 // PERSPECTIVE
                  </div>
                </div>
                <div className="border-t-2 border-[var(--border)] bg-[var(--surface)] px-4 py-2.5">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                    {t.about.photoCaption}
                  </p>
                </div>
              </div>

              {/* Operating Principle Stamp */}
              <div className="relative z-10 mt-4 ml-4 border-2 border-[var(--border)] bg-[var(--accent)] p-5 text-[var(--accent-ink)] brutal-shadow sm:ml-8">
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest">
                  {t.about.philosophyLabel}
                </p>
                <p className="mt-2 font-display text-base font-bold leading-snug sm:text-lg">
                  &ldquo;{t.about.philosophyQuote}&rdquo;
                </p>
              </div>
            </div>

            {/* Identity Overview Timeline */}
            <div className="mt-10 border-2 border-[var(--border)] bg-[var(--surface)] brutal-shadow-sm">
              <div className="border-b-2 border-[var(--border)] bg-[var(--surface-muted)] px-5 py-3">
                <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-primary)]">
                  {t.about.timelineTitle}
                </h3>
              </div>
              <dl className="divide-y-2 divide-[var(--border)]">
                {profileData.identityTimeline.map((item, idx) => (
                  <div key={idx} className="px-5 py-4">
                    <dt className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                      {item.label[language]}
                    </dt>
                    <dd className="mt-1 font-display text-sm font-bold text-[var(--text-primary)] sm:text-base">
                      {item.value[language]}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          {/* Right Narrative + Pillars */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="space-y-6 border-2 border-[var(--border)] bg-[var(--surface)] p-6 brutal-shadow sm:p-10">
                <p className="font-display text-2xl font-bold leading-tight text-[var(--text-primary)] sm:text-3xl">
                  {t.about.paragraphs[0]}
                </p>
                <div className="h-[2px] w-16 bg-[var(--border)]" />
                <p className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                  {t.about.paragraphs[1]}
                </p>
                <p className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                  {t.about.paragraphs[2]}
                </p>
              </div>
            </Reveal>

            {/* Core Interests / Pillars */}
            <Reveal delay={0.14} className="mt-10">
              <h3 className="mb-5 font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                {t.about.pillarsTitle}
              </h3>
              <div className="grid gap-5 sm:grid-cols-3">
                {profileData.brandPillars.map((pillar, index) => (
                  <div
                    key={pillar.id}
                    className={`flex flex-col justify-between border-2 border-[var(--border)] p-5 brutal-shadow-sm ${
                      index === 1
                        ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                        : "bg-[var(--surface)] text-[var(--text-primary)]"
                    }`}
                  >
                    <div>
                      <span
                        className={`font-mono text-xs font-bold ${
                          index === 1 ? "text-[var(--accent-ink)]" : "text-[var(--text-secondary)]"
                        }`}
                      >
                        {pillar.number}
                      </span>
                      <h4 className="mt-3 font-display text-lg font-bold leading-snug">
                        {pillar.title[language]}
                      </h4>
                    </div>
                    <p
                      className={`mt-4 text-sm leading-relaxed ${
                        index === 1 ? "text-[var(--accent-ink)]/85" : "text-[var(--text-secondary)]"
                      }`}
                    >
                      {pillar.description[language]}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
