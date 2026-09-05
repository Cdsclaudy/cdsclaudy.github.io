"use client";

/**
 * Contact.tsx — Centered contact section.
 *
 * Contains:
 * - Short introductory text
 * - Large mailto: CTA button
 * - LinkedIn and GitHub icon links
 *
 * No forms — all contact is via mailto or external profile links.
 */

import { motion } from "framer-motion";
import { Mail, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

const EMAIL = "claudiusjdsouza@gmail.com";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-padding"
    >
      <div className="container-narrow">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col items-center text-center gap-8"
        >
          {/* Heading */}
          <motion.div variants={fadeUp}>
            <h2 id="contact-heading" className="section-heading">
              Get in Touch
            </h2>
            <div className="section-heading-underline mx-auto" aria-hidden="true" />
          </motion.div>

          {/* Intro text */}
          <motion.p
            variants={fadeUp}
            className="max-w-xl text-base leading-8 text-gray-600 dark:text-gray-400"
          >
            I&apos;m always open to discussing new opportunities, research
            collaborations, or just chatting about distributed systems and
            interesting engineering problems. Feel free to reach out!
          </motion.p>

          {/* Primary CTA — mailto */}
          <motion.div variants={fadeUp}>
            <a
              href={`mailto:${EMAIL}`}
              aria-label={`Send an email to Claudius at ${EMAIL}`}
            >
              <Button size="lg" className="gap-3 px-8 text-base shadow-lg shadow-accent/20">
                <Mail size={20} aria-hidden="true" />
                {EMAIL}
              </Button>
            </a>
          </motion.div>

          {/* Divider */}
          <motion.div
            variants={fadeUp}
            aria-hidden="true"
            className="flex items-center gap-4 w-full max-w-xs"
          >
            <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
            <span className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wider">
              or connect
            </span>
            <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
          </motion.div>

          {/* Social links */}
          <motion.nav
            variants={fadeUp}
            aria-label="Social profile links"
          >
            <ul role="list" className="flex items-center gap-5">
              <li>
                <a
                  href="https://linkedin.com/in/claudius-dsouza"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Claudius D'Souza on LinkedIn (opens in new tab)"
                  className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-5 py-3 text-sm font-medium text-gray-700 shadow-sm hover:border-accent hover:text-accent transition-colors dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-accent dark:hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  <Linkedin size={18} aria-hidden="true" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/cdsclaudy"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Claudius D'Souza on GitHub (opens in new tab)"
                  className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-5 py-3 text-sm font-medium text-gray-700 shadow-sm hover:border-accent hover:text-accent transition-colors dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-accent dark:hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  <Github size={18} aria-hidden="true" />
                  GitHub
                </a>
              </li>
            </ul>
          </motion.nav>
        </motion.div>
      </div>
    </section>
  );
}
