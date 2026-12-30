"use client";

import React, { useState } from "react";
import { Check, Copy, ExternalLink, Lock, Mail, Phone } from "lucide-react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { profileData } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  const { language, t } = usePortfolio();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback copy method if clipboard API is restricted
      const textarea = document.createElement("textarea");
      textarea.value = profileData.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[var(--bg)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="contact-heading">
          <SectionHeading
            number={t.contact.sectionNumber}
            eyebrow={t.contact.eyebrow}
            headline={t.contact.headline}
          />
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left Editorial Statement & Primary Actions */}
          <Reveal className="flex flex-col justify-between border-2 border-[var(--border)] bg-[var(--accent)] p-6 text-[var(--accent-ink)] brutal-shadow sm:p-10 lg:col-span-7">
            <div>
              <p className="font-display text-2xl font-bold leading-snug sm:text-3xl">
                {t.contact.supportingText}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button
                  href={`mailto:${profileData.email}`}
                  variant="secondary"
                  className="bg-[#101010] text-[#F3F0E8] hover:bg-[#1A1A1A]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.emailCta}</span>
                </Button>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className="inline-flex items-center gap-2.5 border-2 border-[var(--border)] bg-[#FFFFFF] px-5 py-3 font-display text-sm font-bold uppercase tracking-wider text-[#151817] brutal-shadow brutal-interactive hover:bg-[#F3F4F2] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>{t.contact.copiedEmail}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>{t.contact.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-10 border-t-2 border-[var(--border)] pt-5">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-ink)]/85">
                {t.contact.closingStatement}
              </p>
            </div>
          </Reveal>

          {/* Right Contact Directory & Social Channels */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between divide-y-2 divide-[var(--border)] border-2 border-[var(--border)] bg-[var(--surface)] brutal-shadow">
              {/* Email */}
              <div className="p-6">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                  {t.contact.emailLabel}
                </p>
                <a
                  href={`mailto:${profileData.email}`}
                  className="mt-2 inline-flex items-center gap-2 font-display text-lg font-bold text-[var(--text-primary)] underline-offset-4 hover:underline sm:text-xl break-all"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="break-all">{profileData.email}</span>
                </a>
              </div>

              {/* Phone */}
              <div className="p-6">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                  {t.contact.phoneLabel}
                </p>
                <a
                  href={profileData.phoneHref}
                  className="mt-2 inline-flex items-center gap-2 font-display text-lg font-bold text-[var(--text-primary)] underline-offset-4 hover:underline sm:text-xl"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{profileData.phoneDisplay}</span>
                </a>
              </div>

              {/* Social Links & Honest Placeholders */}
              <div className="p-6">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                  {t.contact.socialLabel}
                </p>

                <div className="mt-4 space-y-3">
                  <a
                    href={profileData.linktreeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border-2 border-[var(--border)] bg-[var(--accent)] px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-ink)] brutal-shadow-sm brutal-interactive"
                  >
                    <span>Linktree — {t.contact.linktreeCta}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={profileData.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border-2 border-[var(--border)] bg-[var(--bg)] px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] brutal-shadow-sm brutal-interactive hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                  >
                    <span>GitHub — @{profileData.githubHandle}</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    title={t.contact.pendingUrlNote}
                    className="flex w-full items-center justify-between border-2 border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-left font-mono text-xs font-bold text-[var(--text-secondary)] opacity-75 cursor-not-allowed"
                  >
                    <span>LinkedIn · {profileData.linkedinPlaceholder[language]}</span>
                    <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
