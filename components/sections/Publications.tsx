"use client";

/**
 * Publications.tsx — Academic publication cards.
 *
 * Each publication card shows the full citation, conference venue,
 * a Springer DOI link, and a "View on Springer" button.
 */

import { motion } from "framer-motion";
import { BookOpen, ExternalLink } from "lucide-react";

interface Publication {
  authors: string;
  year: number;
  title: string;
  conference: string;
  publisher: string;
  pages: string;
  doi: string;
  springerUrl: string;
  note?: string;
}

const PUBLICATIONS: Publication[] = [
  {
    authors: "D\u2019Souza, Claudius · Giri, Animesh",
    year: 2025,
    title:
      "Improving Work Integrated Learning Outcomes Through Big Data Technologies: An Insight into Student Learning Patterns",
    conference: "ICONWIL 2024 — International Conference on Work Integrated Learning",
    publisher: "Springer, Singapore",
    pages: "pp. 801–815",
    doi: "10.1007/978-981-96-0201-8_50",
    springerUrl: "https://link.springer.com/chapter/10.1007/978-981-96-0201-8_50",
    note:
      "Proposes a Scalable Feedback Analysis Pipeline leveraging Apache Kafka, BERT, BART, and GPT-3.5 to extract actionable insights from student WIL feedback at scale.",
  },
  {
    authors:
      "Arunvenkat, C. A. · Ashutosh · Routray, Ashutosh · D\u2019Souza, Claudius · Kasturi, Nivedita",
    year: 2025,
    title:
      "Multi-variant Facial Age Progression Using GANs Variated by Genetic Algorithm and Generative AI",
    conference: "ERCICA 2024 — International Conference on Emerging Research in Computing, Information, Communication and Applications",
    publisher: "Springer, Singapore",
    pages: "pp. 49–62",
    doi: "10.1007/978-981-96-4679-1_5",
    springerUrl: "https://link.springer.com/chapter/10.1007/978-981-96-4679-1_5",
    note:
      "Addresses the missing-persons identification problem by generating realistic age-progressed facial images across multiple demographic variants using GANs optimised with a genetic algorithm.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Publications() {
  return (
    <section
      id="publications"
      aria-labelledby="publications-heading"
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
          <h2 id="publications-heading" className="section-heading">
            Publications
          </h2>
          <div className="section-heading-underline" aria-hidden="true" />
        </motion.div>

        {/* Publication list */}
        <ol
          aria-label="Academic publications"
          className="flex flex-col gap-5"
        >
          {PUBLICATIONS.map((pub, idx) => (
            <motion.li
              key={idx}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: idx * 0.1 }}
            >
              <article
                className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-900"
                aria-labelledby={`pub-title-${idx}`}
              >
                {/* Number + icon + year */}
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent dark:text-blue-400"
                    >
                      <BookOpen size={16} />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                      {pub.publisher} &middot; {pub.pages}
                    </span>
                  </div>
                  <span className="text-xs text-gray-400 dark:text-gray-500 whitespace-nowrap">
                    {pub.year}
                  </span>
                </div>

                {/* Title */}
                <h3
                  id={`pub-title-${idx}`}
                  className="mb-1 text-base font-semibold text-gray-900 dark:text-gray-50 leading-snug"
                >
                  {pub.title}
                </h3>

                {/* Conference */}
                <p className="mb-1 text-xs font-medium text-accent dark:text-blue-400">
                  {pub.conference}
                </p>

                {/* Authors */}
                <p className="mb-3 text-sm text-gray-500 dark:text-gray-400 italic">
                  {pub.authors} ({pub.year})
                </p>

                {/* Note */}
                {pub.note && (
                  <p className="mb-4 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {pub.note}
                  </p>
                )}

                {/* Links */}
                <div className="flex flex-wrap items-center gap-3 mt-2">
                  <a
                    href={pub.springerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View "${pub.title}" on Springer (opens in new tab)`}
                    className="inline-flex items-center gap-1.5 rounded-md border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-700 transition-colors hover:border-accent hover:text-accent dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:text-blue-400"
                  >
                    <ExternalLink size={12} aria-hidden="true" />
                    View on Springer
                  </a>
                  <span className="text-xs text-gray-400 dark:text-gray-600 font-mono">
                    DOI: {pub.doi}
                  </span>
                </div>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
