"use client";

import { useEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";

export const sections = [{ id: "work" }, { id: "projects" }, { id: "toolbox" }, { id: "education" }, { id: "contact" }] as const;

type SectionId = (typeof sections)[number]["id"];

type HeaderProps = {
  text: {
    skip: string;
    home: string;
    nav: string;
    menu: string;
    close: string;
    toDark: string;
    toLight: string;
    dark: string;
    light: string;
    theme: string;
    switchLanguage: string;
    sections: Record<SectionId, string>;
  };
  status: string;
  email: string;
  language: { href: string; code: "en" | "de" };
};

const HEADER_H = 56;
const POS_KEY = "lang-switch-pos";

/** Remember which section (and how far into it) the visitor is reading, so the other language opens there. */
function saveReadingPosition() {
  try {
    const ids = ["top", ...sections.map((s) => s.id)];
    let id = "top";
    let fraction = 0;
    for (const sid of ids) {
      const el = document.getElementById(sid);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (r.top <= HEADER_H + 1 || sid === "top") {
        id = sid;
        fraction = r.height > 0 ? Math.min(1, Math.max(0, (HEADER_H - r.top) / r.height)) : 0;
      }
    }
    sessionStorage.setItem(POS_KEY, JSON.stringify({ id, fraction, at: Date.now() }));
  } catch {
    /* storage unavailable: fall back to opening at the top */
  }
}

/** Counterpart to saveReadingPosition: jump to the remembered spot after a language switch. */
function restoreReadingPosition() {
  const hash = window.location.hash.slice(1);
  if (hash) {
    // The browser's own smooth fragment scroll gets cancelled while the page hydrates; redo it instantly.
    document.getElementById(decodeURIComponent(hash))?.scrollIntoView({ behavior: "instant" });
  }
  try {
    const raw = sessionStorage.getItem(POS_KEY);
    if (!raw) return;
    sessionStorage.removeItem(POS_KEY);
    if (window.location.hash) return; // an explicit deep link wins
    const pos = JSON.parse(raw) as { id?: string; fraction?: number; at?: number };
    if (typeof pos.at !== "number" || Date.now() - pos.at > 10_000) return;
    const el = pos.id ? document.getElementById(pos.id) : null;
    if (!el) return;
    const fraction = Math.min(1, Math.max(0, Number(pos.fraction) || 0));
    const r = el.getBoundingClientRect();
    const top = Math.max(0, window.scrollY + r.top + fraction * r.height - HEADER_H);
    window.scrollTo({ top, behavior: "instant" });
  } catch {
    /* ignore malformed data */
  }
}

function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const targets = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    targets.forEach((t) => observer.observe(t));

    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.4) setActive(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return active;
}

export default function Header({ text, status, email, language }: HeaderProps) {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // While the menu is open: lock scroll, make the page behind it inert, focus the first link.
  useEffect(() => {
    if (!open) return;
    const behind = [document.getElementById("main"), document.getElementById("site-footer")].filter(
      (el): el is HTMLElement => el !== null,
    );
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    behind.forEach((el) => (el.inert = true));
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      behind.forEach((el) => (el.inert = false));
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    restoreReadingPosition();
  }, []);

  useEffect(() => {
    const close = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper">
      <a
        href="#main"
        className="label sr-only bg-ink px-3 py-2 text-paper focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50"
      >
        {text.skip}
      </a>

      <div className="mx-auto flex h-14 max-w-[1680px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <a href="#top" className="group flex items-baseline gap-2" aria-label={text.home}>
          <span className="whitespace-nowrap font-serif text-[1.45rem] leading-none tracking-tight">Devansh Kumar</span>
          <span
            aria-hidden
            className="inline-block h-1.5 w-1.5 translate-y-[-2px] rounded-full bg-accent transition-transform duration-500 group-hover:scale-150"
          />
        </a>

        <nav aria-label={text.nav} className="hidden lg:block">
          <ol className="flex items-center gap-7">
            {sections.map((s, i) => {
              const isActive = active === s.id;
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`group flex items-baseline gap-1.5 text-[0.95rem] transition-colors ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`font-mono text-[0.65rem] transition-colors ${isActive ? "text-accent-ink" : "text-muted"}`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={isActive ? "underline decoration-accent decoration-2 underline-offset-[6px]" : ""}>
                      {text.sections[s.id]}
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <p className="label hidden items-center gap-2 whitespace-nowrap text-muted xl:flex">
            <span aria-hidden className="live-dot inline-block h-2 w-2 shrink-0 rounded-full bg-accent" />
            {status}
          </p>

          <a
            href={language.href}
            hrefLang={language.code}
            lang={language.code}
            aria-label={text.switchLanguage}
            title={text.switchLanguage}
            onClick={saveReadingPosition}
            className="label border border-ink px-2.5 py-1.5 transition-colors hover:bg-ink hover:text-paper"
          >
            {language.code.toUpperCase()}
          </a>
          <ThemeToggle labels={{ toDark: text.toDark, toLight: text.toLight, dark: text.dark, light: text.light, theme: text.theme }} />

          <button
            ref={toggleRef}
            type="button"
            className="label border border-ink px-3 py-1.5 transition-colors hover:bg-ink hover:text-paper lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? text.close : text.menu}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={menuRef}
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-14 z-40 flex-col justify-between overflow-y-auto border-t border-rule bg-paper px-5 pb-8 pt-6 sm:px-8 lg:hidden [&:not([hidden])]:flex"
      >
        <nav aria-label={text.nav}>
          <ol>
            {sections.map((s, i) => (
              <li key={s.id} className="border-b border-rule">
                <a
                  href={`#${s.id}`}
                  onClick={() => setOpen(false)}
                  className="fade-up flex items-baseline justify-between py-4"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <span className="font-serif text-[2.75rem] leading-none tracking-tight">{text.sections[s.id]}</span>
                  <span aria-hidden className="font-mono text-xs text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-10 space-y-3">
          <p className="label flex items-center gap-2 text-muted">
            <span aria-hidden className="live-dot inline-block h-2 w-2 rounded-full bg-accent" />
            {status}
          </p>
          <a href={`mailto:${email}`} className="link-rule block break-words text-lg">
            {email}
          </a>
          <a
            href={language.href}
            hrefLang={language.code}
            lang={language.code}
            aria-label={text.switchLanguage}
            title={text.switchLanguage}
            onClick={saveReadingPosition}
            className="label inline-block border border-ink px-2.5 py-1.5 transition-colors hover:bg-ink hover:text-paper"
          >
            {language.code.toUpperCase()}
          </a>
        </div>
      </div>
    </header>
  );
}
