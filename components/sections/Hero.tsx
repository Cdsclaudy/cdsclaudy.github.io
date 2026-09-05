"use client";

/**
 * Hero.tsx — Full-screen landing section (Client Component).
 *
 * Features:
 * - Animated typing subtitle cycling through role strings
 * - Framer Motion fade-in/slide-up entrance animations
 * - Two CTA buttons: "View My Work" (scroll) and "Contact Me" (mailto)
 * - Respects reduced-motion preference via Framer Motion
 */

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const TYPING_ROLES = [
  "MSCS Student @ Georgia Tech",
  "Full Stack Engineer",
  "Distributed Systems Enthusiast",
];

/** Hook that cycles through strings with a typewriter effect. */
function useTypingEffect(strings: string[], speed = 80, pause = 1800) {
  const [display, setDisplay]   = useState("");
  const [roleIdx, setRoleIdx]   = useState(0);
  const [charIdx, setCharIdx]   = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = strings[roleIdx];

    if (!deleting && charIdx === current.length) {
      // Pause at end before deleting
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }

    if (deleting && charIdx === 0) {
      // Move to next string
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % strings.length);
      return;
    }

    const delta = deleting ? speed / 2 : speed;
    const t = setTimeout(() => {
      setCharIdx((i) => i + (deleting ? -1 : 1));
      setDisplay(current.slice(0, charIdx + (deleting ? -1 : 1)));
    }, delta);

    return () => clearTimeout(t);
  }, [charIdx, deleting, roleIdx, strings, speed, pause]);

  return display;
}

/** Shared Framer Motion variants for staggered entrance. */
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  const typedText = useTypingEffect(TYPING_ROLES);

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-screen flex-col items-center justify-center text-center section-padding"
    >
      {/* Subtle decorative gradient blob — purely visual, aria-hidden */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl dark:bg-accent/5" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container-narrow flex flex-col items-center gap-6"
      >
        {/* Greeting badge */}
        <motion.div variants={itemVariants}>
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent dark:text-blue-300">
            👋 Welcome to my portfolio
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl font-bold tracking-tight text-gray-900 dark:text-gray-50 sm:text-6xl lg:text-7xl"
        >
          Claudius D&apos;Souza
        </motion.h1>

        {/* Animated typing subtitle */}
        <motion.div
          variants={itemVariants}
          className="h-10 flex items-center justify-center"
          aria-live="polite"
          aria-label={`Currently: ${typedText}`}
        >
          <span className="text-2xl font-semibold text-accent sm:text-3xl">
            {typedText}
            {/* Blinking caret */}
            <span
              aria-hidden="true"
              className="ml-0.5 inline-block h-7 w-0.5 animate-pulse bg-accent align-middle"
            />
          </span>
        </motion.div>

        {/* Short bio */}
        <motion.p
          variants={itemVariants}
          className="max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-400"
        >
          Passionate to develop and collaborate. I build scalable, resilient systems
          at the intersection of distributed computing and modern web engineering.
          Based in Atlanta, GA.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Button
            size="lg"
            asChild={false}
            onClick={() =>
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
            }
            aria-label="View my projects — scroll to projects section"
          >
            <ArrowDown size={18} aria-hidden="true" />
            View My Work
          </Button>

          <Button
            size="lg"
            variant="outline"
            asChild={false}
            onClick={() =>
              (window.location.href = "mailto:claudiusjdsouza@gmail.com")
            }
            aria-label="Contact me via email"
          >
            <Mail size={18} aria-hidden="true" />
            Contact Me
          </Button>
        </motion.div>

        {/* Location indicator */}
        <motion.p
          variants={itemVariants}
          className="flex items-center gap-1.5 text-sm text-gray-400 dark:text-gray-500"
        >
          <span aria-hidden="true">📍</span>
          Atlanta, GA
        </motion.p>
      </motion.div>

      {/* Scroll-down indicator — hidden from assistive technology */}
      <div
        aria-hidden="true"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-gray-400 dark:text-gray-600"
      >
        <ArrowDown size={22} />
      </div>
    </section>
  );
}
