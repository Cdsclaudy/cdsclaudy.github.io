/**
 * Footer.tsx — Site footer (Server Component).
 *
 * Displays copyright, tech credits, and quick social links.
 */
import { Github, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950"
      aria-label="Site footer"
    >
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          {/* Copyright */}
          <p className="text-sm text-gray-500 dark:text-gray-400">
            &copy; 2025 Claudius D&apos;Souza &middot; Built with{" "}
            <span className="font-medium text-gray-700 dark:text-gray-300">
              Next.js
            </span>{" "}
            &amp;{" "}
            <span className="font-medium text-gray-700 dark:text-gray-300">
              Tailwind CSS
            </span>
          </p>

          {/* Social icon links */}
          <nav aria-label="Social links">
            <ul role="list" className="flex items-center gap-4">
              <li>
                <a
                  href="https://github.com/cdsclaudy"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Claudius D'Souza on GitHub (opens in new tab)"
                  className="text-gray-400 hover:text-accent dark:hover:text-accent transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded"
                >
                  <Github size={20} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/in/claudius-dsouza"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Claudius D'Souza on LinkedIn (opens in new tab)"
                  className="text-gray-400 hover:text-accent dark:hover:text-accent transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded"
                >
                  <Linkedin size={20} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
