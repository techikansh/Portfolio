"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

function apply(theme: Theme) {
  const root = document.documentElement;
  const set = () => {
    root.dataset.theme = theme;
  };
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Cross-fade where supported; otherwise switch instantly.
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (doc.startViewTransition && !reduce) doc.startViewTransition(set);
  else set();
}

type Labels = { toDark: string; toLight: string; dark: string; light: string; theme: string };

export default function ThemeToggle({ className = "", labels }: { className?: string; labels: Labels }) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");

    // Keep following the system until the visitor picks a theme themselves.
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => {
      if (localStorage.getItem("theme")) return;
      const next: Theme = e.matches ? "dark" : "light";
      apply(next);
      setTheme(next);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const next: Theme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => {
        try {
          localStorage.setItem("theme", next);
        } catch {}
        apply(next);
        setTheme(next);
      }}
      aria-label={theme ? (next === "dark" ? labels.toDark : labels.toLight) : labels.theme}
      title={theme ? (next === "dark" ? labels.toDark : labels.toLight) : undefined}
      className={`label group inline-flex items-center gap-2 border border-ink px-2.5 py-1.5 transition-colors hover:bg-ink hover:text-paper ${className}`}
    >
      <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-180">
        <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 1.75a6.25 6.25 0 0 1 0 12.5z" fill="currentColor" />
      </svg>
      <span aria-hidden className="hidden w-[2.6rem] text-left sm:inline">
        {theme ? (theme === "dark" ? labels.light : labels.dark) : labels.theme}
      </span>
    </button>
  );
}
