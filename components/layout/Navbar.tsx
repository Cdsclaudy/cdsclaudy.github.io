"use client";

/**
 * Navbar.tsx — Sticky navigation bar.
 *
 * Features:
 * - Logo (initials "CD") that links to page top
 * - Smooth-scroll nav links
 * - Dark / light mode toggle (sun/moon icons — no color-only signal)
 * - Mobile hamburger menu with full-screen overlay
 * - All interactive elements have visible focus rings & aria-labels
 */

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "About",        href: "#about" },
  { label: "Skills",       href: "#skills" },
  { label: "Experience",   href: "#experience" },
  { label: "Projects",     href: "#projects" },
  { label: "Contact",      href: "#contact" },
];

export default function Navbar() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted]     = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [scrolled, setScrolled]   = useState(false);

  // Avoid hydration mismatch for theme icon
  useEffect(() => { setMounted(true); }, []);

  // Add shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const toggleTheme = () =>
    setTheme(resolvedTheme === "dark" ? "light" : "dark");

  const isDark = resolvedTheme === "dark";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        "bg-white/90 dark:bg-gray-950/90 backdrop-blur-md",
        scrolled && "shadow-sm border-b border-gray-200 dark:border-gray-800"
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
      >
        {/* ── Logo ── */}
        <a
          href="#main-content"
          aria-label="Claudius D'Souza — back to top"
          className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-white font-bold text-lg focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 transition-transform hover:scale-105"
        >
          CD
        </a>

        {/* ── Desktop nav links ── */}
        <ul
          role="list"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className={cn(
                  "text-sm font-medium text-gray-600 hover:text-accent",
                  "dark:text-gray-300 dark:hover:text-accent",
                  "transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded"
                )}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* ── Right-side controls ── */}
        <div className="flex items-center gap-3">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label={mounted && isDark ? "Switch to light mode" : "Switch to dark mode"}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-lg",
              "text-gray-600 hover:text-accent dark:text-gray-300 dark:hover:text-accent",
              "hover:bg-gray-100 dark:hover:bg-gray-800",
              "transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            )}
          >
            {/* Show icon only after mount to avoid SSR mismatch */}
            {mounted ? (
              isDark ? (
                <Sun size={18} aria-hidden="true" />
              ) : (
                <Moon size={18} aria-hidden="true" />
              )
            ) : (
              <span className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className={cn(
              "md:hidden flex h-9 w-9 items-center justify-center rounded-lg",
              "text-gray-600 hover:text-accent dark:text-gray-300 dark:hover:text-accent",
              "hover:bg-gray-100 dark:hover:bg-gray-800",
              "transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            )}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* ── Mobile menu overlay ── */}
      {menuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-label="Navigation menu"
          className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950"
        >
          <ul role="list" className="flex flex-col px-4 py-4 gap-1">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "block w-full rounded-lg px-4 py-3 text-sm font-medium",
                    "text-gray-700 hover:text-accent hover:bg-gray-50",
                    "dark:text-gray-200 dark:hover:text-accent dark:hover:bg-gray-900",
                    "transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  )}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
