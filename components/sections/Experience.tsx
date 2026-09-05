"use client";

/**
 * Experience.tsx — Vertical timeline of professional roles.
 *
 * Each entry is an <article> inside a styled timeline.
 * The timeline line is purely decorative (aria-hidden).
 * Date ranges are marked with <time> elements.
 */

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ExperienceEntry {
  org: string;
  role: string;
  location: string;
  start: string;
  end: string;
  description: string[];
  tags: string[];
  current?: boolean;
}

const EXPERIENCES: ExperienceEntry[] = [
  {
    org: "Fidelity Investments",
    role: "Full Stack Engineer",
    location: "Bengaluru, India",
    start: "Aug 2024",
    end: "Aug 2026",
    description: [
      "Modernized legacy C2C cloud applications through reengineering, focusing on backend APIs and Java batch jobs.",
      "Conducted QA operations including Jest regression testing and chaos testing to ensure system resilience under high load.",
      "Acted as Scrum Master, facilitating agile processes and mentoring interns on DevOps best practices.",
    ],
    tags: ["Spring Boot", "AWS", "Kubernetes", "Jest", "Chaos Engineering", "Scrum"],
  },
  {
    org: "Fidelity Investments",
    role: "FSE Intern (Mutual Funds Domain)",
    location: "Bengaluru, India",
    start: "Jan 2024",
    end: "Jun 2024",
    description: [
      "Re-engineered data persistence layers by migrating legacy Stored Procedures to JPA, significantly improving maintainability and reducing query latency.",
    ],
    tags: ["Spring Boot", "JPA", "Oracle", "Microservices", "Java"],
  },
  {
    org: "Fidelity Investments",
    role: "Summer Intern",
    location: "Bengaluru, India",
    start: "Jun 2023",
    end: "Aug 2023",
    description: [
      "Migrated legacy .NET batch processing jobs to a Spring Boot microservices architecture, enhancing scalability and integration with modern cloud infrastructure.",
    ],
    tags: ["Spring Boot", "Apache Kafka", "Docker", ".NET Migration"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function IconBadge() {
  return (
    <span
      aria-hidden="true"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-white dark:bg-gray-950 z-10"
    >
      <Briefcase size={16} className="text-accent" />
    </span>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-padding bg-gray-50 dark:bg-gray-900/50"
    >
      <div className="container-narrow">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
        >
          <h2 id="experience-heading" className="section-heading">
            Experience
          </h2>
          <div className="section-heading-underline" aria-hidden="true" />
        </motion.div>

        {/* Timeline */}
        <ol
          aria-label="Work experience timeline"
          className="relative flex flex-col gap-0"
        >
          {/* Vertical line — decorative */}
          <li
            aria-hidden="true"
            className="absolute left-4 top-5 bottom-5 w-px bg-gray-200 dark:bg-gray-700 sm:left-5"
          />

          {EXPERIENCES.map((exp, idx) => (
            <motion.li
              key={`${exp.org}-${exp.role}`}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: idx * 0.08 }}
              className="relative flex gap-5 pb-10 last:pb-0"
            >
              {/* Timeline dot / icon */}
              <div className="flex flex-col items-center">
                <IconBadge />
              </div>

              {/* Card content */}
              <article
                className="flex-1 rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900"
                aria-labelledby={`exp-title-${idx}`}
              >
                {/* Header row */}
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <h3
                      id={`exp-title-${idx}`}
                      className="text-base font-semibold text-gray-900 dark:text-gray-50"
                    >
                      {exp.role}
                    </h3>
                    <p className="text-sm text-accent font-medium">
                      {exp.org} &middot; {exp.location}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-1">
                    <p className="text-xs text-gray-400 dark:text-gray-500 whitespace-nowrap">
                      <time dateTime={exp.start}>{exp.start}</time>
                      {" — "}
                      <time dateTime={exp.end}>{exp.end}</time>
                    </p>
                    {exp.current && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700 dark:bg-green-900/40 dark:text-green-400">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-green-500 dark:bg-green-400"
                        />
                        Current
                      </span>
                    )}
                  </div>
                </div>

                {/* Description bullets */}
                <ul
                  className="mb-4 flex flex-col gap-1.5 list-none"
                  aria-label="Responsibilities and achievements"
                >
                  {exp.description.map((point, i) => (
                    <li
                      key={i}
                      className="flex gap-2 text-sm text-gray-600 dark:text-gray-400"
                    >
                      <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <ul
                  role="list"
                  aria-label="Technologies used"
                  className="flex flex-wrap gap-1.5"
                >
                  {exp.tags.map((tag) => (
                    <li key={tag}>
                      <Badge variant="secondary">{tag}</Badge>
                    </li>
                  ))}
                </ul>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
