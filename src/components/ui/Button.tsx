"use client";

import React from "react";

type ButtonVariant = "primary" | "secondary" | "outline";

interface BaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
}

type AnchorButtonProps = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--accent)] text-[var(--accent-ink)] border-2 border-[var(--border)] brutal-shadow brutal-interactive hover:bg-[var(--accent)]",
  secondary:
    "bg-[var(--surface)] text-[var(--text-primary)] border-2 border-[var(--border)] brutal-shadow brutal-interactive hover:bg-[var(--surface-muted)]",
  outline:
    "bg-transparent text-[var(--text-primary)] border-2 border-[var(--border)] brutal-interactive hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]",
};

export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: AnchorButtonProps | NativeButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2.5 px-5 py-3 font-display text-sm font-bold uppercase tracking-wider cursor-pointer disabled:cursor-not-allowed disabled:opacity-50";

  if ("href" in props && props.href !== undefined) {
    const { href, ...anchorProps } = props;
    return (
      <a href={href} className={`${base} ${variantClasses[variant]} ${className}`} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = props as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      type={buttonProps.type ?? "button"}
      className={`${base} ${variantClasses[variant]} ${className}`}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
