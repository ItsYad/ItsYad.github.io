"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, MapPin } from "lucide-react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { profileData } from "@/data/profile";
import { Button } from "@/components/ui/Button";

export function Hero() {
  const { language, t } = usePortfolio();

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b-2 border-[var(--border)] bg-[var(--bg)]"
    >
      {/* Subtle architectural background coordinate lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grid-bg opacity-45"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-10 lg:px-8 lg:pb-16 lg:pt-10">
        {/* Top Metadata Row */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--border)] pb-3.5"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex shrink-0 items-center whitespace-nowrap border-2 border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-primary)]">
              {profileData.monogram} {"//"} 00
            </span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--text-secondary)] sm:text-xs">
              {t.hero.eyebrow}
            </span>
          </div>
          <span className="hidden border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--text-primary)] sm:inline-block">
            {t.hero.floatingLabelTop}
          </span>
        </motion.div>

        {/* Asymmetric 12-Col Editorial Grid */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Typography & Storytelling Column */}
          <div className="lg:col-span-7 xl:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 flex flex-wrap items-center gap-3"
            >
              <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-[var(--text-primary)] sm:text-base">
                {profileData.displayName}
              </span>
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-[var(--border)]" />
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-secondary)] sm:text-sm">
                {profileData.roleTagline[language]}
              </span>
            </motion.div>

            {/* Oversized Display Headline */}
            <h1
              id="hero-heading"
              className="font-display text-[2.65rem] font-bold uppercase leading-[0.94] tracking-tight text-[var(--text-primary)] sm:text-6xl md:text-7xl xl:text-[5.1rem]"
            >
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                {t.hero.headlineLines[0]}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="mt-1 block"
              >
                {t.hero.headlineLines[1]}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="mt-2 inline-block border-2 border-[var(--border)] bg-[var(--accent)] px-3 py-1 text-[var(--accent-ink)] brutal-shadow sm:px-4"
              >
                {t.hero.headlineLines[2]}
              </motion.span>
            </h1>

            {/* Supporting Narrative */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-2xl border-l-4 border-[var(--border)] pl-5 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
            >
              {t.hero.supportingText}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap items-center gap-4"
            >
              <Button href="#projects" variant="primary">
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="#contact" variant="secondary">
                <span>{t.hero.secondaryCta}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </motion.div>
          </div>

          {/* Right Editorial Visual & Overlapping Portrait Composition */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none xl:col-span-4"
          >
            {/* Floating Top-Right Label */}
            <div className="mb-3 flex items-center justify-between">
              <span className="border-2 border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-primary)] brutal-shadow-sm">
                {t.hero.floatingLabelBottom}
              </span>
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                00 {"//"} HERO
              </span>
            </div>

            <div className="relative pb-6 pr-4 sm:pr-6">
              {/* Intentional Offset Lime Visual Block */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 right-0 top-5 left-5 border-2 border-[var(--border)] bg-[var(--accent)]"
              />

              {/* Official Portrait Frame */}
              <div className="relative z-10 border-2 border-[var(--border)] bg-[var(--surface)] brutal-shadow overflow-hidden">
                <div className="relative aspect-[4/5] w-full bg-[var(--surface-muted)]">
                  <Image
                    src="/images/profile/hero-portrait.jpg"
                    alt={`${profileData.displayName} — ITS Surabaya`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover object-top"
                  />
                  <div className="absolute left-3 top-3 border-2 border-[var(--border)] bg-[var(--accent)] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--accent-ink)]">
                    {profileData.monogram}
                  </div>
                </div>
                <div className="border-t-2 border-[var(--border)] bg-[var(--surface)] px-4 py-3">
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
                    {t.hero.portraitCaption}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-[var(--muted)]">
                    {t.hero.portraitSubCaption}
                  </p>
                </div>
              </div>

              {/* Tilted Location Sticker */}
              <div className="absolute -bottom-1 -left-2 z-20 -rotate-3 border-2 border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 brutal-shadow-sm sm:-left-5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center border border-[var(--border)] bg-[var(--accent)] text-[var(--accent-ink)]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                    {profileData.location}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
