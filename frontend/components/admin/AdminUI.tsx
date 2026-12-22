"use client";

import type { ReactNode } from "react";
import { CloseIcon } from "./AdminIcons";

export function AdminPageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-border/80">
      <div>
        <h1 className="font-serif text-2xl sm:text-[1.65rem] font-bold text-ink tracking-tight">
          {title}
        </h1>
        {subtitle && <p className="mt-1 text-sm text-ink-muted">{subtitle}</p>}
      </div>
      {action && <div className="flex items-center gap-2.5 shrink-0">{action}</div>}
    </div>
  );
}

export function StatusBadge({
  tone,
  children,
}: {
  tone: "emerald" | "amber" | "crimson" | "neutral" | "saffron";
  children: ReactNode;
}) {
  const styles: Record<typeof tone, string> = {
    emerald: "bg-emerald-50 text-emerald-800 border-emerald-200",
    amber: "bg-amber-50 text-amber-900 border-amber-200",
    crimson: "bg-crimson-soft text-crimson border-crimson/20",
    saffron: "bg-saffron-light text-saffron border-saffron-border/40",
    neutral: "bg-surface-muted text-ink-muted border-border",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${styles[tone]}`}
    >
      {children}
    </span>
  );
}

export function ToggleSwitch({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  hint?: string;
}) {
  return (
    <label className="flex items-start justify-between gap-4 cursor-pointer select-none py-1">
      <span className="min-w-0">
        <span className="block text-sm font-medium text-ink">{label}</span>
        {hint && <span className="block text-xs text-ink-muted mt-0.5">{hint}</span>}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
          checked ? "bg-crimson" : "bg-border"
        }`}
      >
        <span
          className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-xs transition-transform ${
            checked ? "translate-x-5.5" : "translate-x-1"
          }`}
        />
      </button>
    </label>
  );
}

export function BilingualTabs({
  active,
  onChange,
}: {
  active: "ne" | "en";
  onChange: (tab: "ne" | "en") => void;
}) {
  return (
    <div className="inline-flex rounded-lg border border-border bg-surface-muted p-1">
      <button
        type="button"
        onClick={() => onChange("ne")}
        className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
          active === "ne"
            ? "bg-surface text-crimson shadow-xs"
            : "text-ink-muted hover:text-ink"
        }`}
      >
        नेपाली (Primary)
      </button>
      <button
        type="button"
        onClick={() => onChange("en")}
        className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
          active === "en"
            ? "bg-surface text-crimson shadow-xs"
            : "text-ink-muted hover:text-ink"
        }`}
      >
        English
      </button>
    </div>
  );
}

export function SlideOver({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-ink/40 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-surface shadow-2xl border-l border-border">
        <div className="flex items-start justify-between gap-4 border-b border-border bg-bg/70 px-6 py-4">
          <div className="min-w-0">
            <h2 className="font-serif text-lg font-bold text-ink truncate">{title}</h2>
            {subtitle && <p className="text-xs text-ink-muted mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="rounded-lg p-1.5 text-ink-muted hover:bg-surface-muted hover:text-ink"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">{children}</div>

        {footer && (
          <div className="flex items-center justify-between gap-3 border-t border-border bg-bg/70 px-6 py-3.5">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export function AdminCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-xl border border-border bg-surface shadow-2xs ${className}`}>
      {children}
    </div>
  );
}
