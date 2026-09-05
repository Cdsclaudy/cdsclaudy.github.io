"use client";

/**
 * Skills.tsx — Badge grid organised by category.
 *
 * Categories:
 *  - Languages
 *  - Systems & Tools
 *  - Frameworks
 *  - Concepts
 *
 * Accessibility: category headings use <h3>, badges are list items.
 * Color is supplemented by the text label — no info conveyed by color alone.
 */

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

interface SkillCategory {
  name: string;
  icon: string;
  skills: string[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: "Languages",
    icon: "{ }",
    skills: ["Java", "Python", "C", "C++", "SQL", "JavaScript", "TypeScript"],
  },
  {
    name: "Systems & Tools",
    icon: "⚙",
    skills: [
      "Apache Kafka",
      "Docker",
      "Kubernetes",
      "AWS",
      "Git",
      "Linux",
      "Jenkins",
      "Terracore",
      "Conda",
      "GitHub Copilot",
    ],
  },
  {
    name: "Frameworks & Libraries",
    icon: "🧩",
    skills: [
      "Spring Boot",
      "PyTorch",
      "TensorFlow",
      "Angular",
      "React",
      "Node.js",
      "Next.js",
      "Jest",
    ],
  },
  {
    name: "Concepts",
    icon: "💡",
    skills: [
      "Distributed Computing",
      "Big Data Architecture",
      "REST APIs",
      "Microservices",
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-padding"
    >
      <div className="container-narrow">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
        >
          <h2 id="skills-heading" className="section-heading">
            Skills
          </h2>
          <div className="section-heading-underline" aria-hidden="true" />
        </motion.div>

        {/* Category grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2"
        >
          {SKILL_CATEGORIES.map((cat) => (
            <motion.div
              key={cat.name}
              variants={cardVariants}
              className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900"
            >
              {/* Category heading */}
              <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                <span aria-hidden="true" className="text-base">
                  {cat.icon}
                </span>
                {cat.name}
              </h3>

              {/* Skill badges */}
              <ul
                role="list"
                aria-label={`${cat.name} skills`}
                className="flex flex-wrap gap-2"
              >
                {cat.skills.map((skill) => (
                  <li key={skill}>
                    <Badge variant="default">{skill}</Badge>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
