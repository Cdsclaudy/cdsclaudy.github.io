"use client";

/**
 * About.tsx — Bio section.
 *
 * Single-column layout with bio text, education info, and research interests.
 * Framer Motion fade-in-on-scroll using whileInView.
 */

import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Briefcase } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } },
};

interface InfoItemProps {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}

function InfoItem({ icon, label, children }: InfoItemProps) {
  return (
    <div className="flex gap-3">
      <span
        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent dark:text-blue-400"
        aria-hidden="true"
      >
        {icon}
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
          {label}
        </p>
        <div className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-padding bg-gray-50 dark:bg-gray-900/50"
    >
      <div className="container-narrow">
        {/* Section heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <h2 id="about-heading" className="section-heading">
            About Me
          </h2>
          <div className="section-heading-underline" aria-hidden="true" />
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col gap-6 max-w-3xl"
        >
          <p className="text-base leading-8 text-gray-600 dark:text-gray-400">
            I&apos;m a{" "}
            <strong className="text-gray-900 dark:text-gray-100 font-semibold">Master&apos;s student in Computer Science at Georgia Tech</strong>,
            where my coursework spans Machine Learning, Artificial Intelligence, Big Data,
            Cybersecurity Response, and Data &amp; Visual Analytics. Prior to this, I spent
            two years as a{" "}
            <strong className="text-gray-900 dark:text-gray-100 font-semibold">Full Stack Engineer at Fidelity Investments</strong>,
            modernising legacy cloud applications, leading QA and chaos testing, and serving
            as Scrum Master.
          </p>

          <p className="text-base leading-8 text-gray-600 dark:text-gray-400">
            I completed my{" "}
            <strong className="text-gray-900 dark:text-gray-100 font-semibold">B.Tech in Computer Science and Engineering</strong> from{" "}
            <strong className="text-gray-900 dark:text-gray-100 font-semibold">PES University</strong> with a CGPA of{" "}
            <strong className="text-gray-900 dark:text-gray-100 font-semibold">9.55 / 10</strong>.
            Honors include the{" "}
            <strong className="text-gray-900 dark:text-gray-100 font-semibold">Dr. CNR Rao Scholarship</strong> (awarded 6 times),
            the <strong className="text-gray-900 dark:text-gray-100 font-semibold">Dr. MRD Scholarship</strong>, and
            the <strong className="text-gray-900 dark:text-gray-100 font-semibold">CS Department Outstanding Contribution Award</strong>.
          </p>

          <div className="flex flex-col gap-4 pt-2">
            <InfoItem
              icon={<Briefcase size={16} />}
              label="Current"
            >
              MSCS Student — Georgia Institute of Technology, Atlanta, GA
            </InfoItem>

            <InfoItem
              icon={<GraduationCap size={16} />}
              label="Education"
            >
              <p>MSCS — Georgia Institute of Technology (Aug 2026 – Present)</p>
              <p>B.Tech CSE — PES University (CGPA: 9.55 / 10, Nov 2020 – May 2024)</p>
            </InfoItem>

            <InfoItem
              icon={<BookOpen size={16} />}
              label="Research Interests"
            >
              Distributed Systems &middot; Big Data Analytics &middot;
              Systems for ML &middot; Generative AI
            </InfoItem>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
