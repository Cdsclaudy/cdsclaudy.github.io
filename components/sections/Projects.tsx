"use client";

/**
 * Projects.tsx — Project / research showcase cards.
 *
 * Each card links to the published Springer chapter.
 */

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Project {
  title: string;
  description: string;
  tags: string[];
  springerUrl: string;
  venue: string;
  year: number;
}

const PROJECTS: Project[] = [
  {
    title: "Scalable WIL Feedback Analysis Pipeline",
    description:
      "Built a distributed pipeline to analyse student Work Integrated Learning (WIL) feedback at scale. The system combines Apache Kafka for real-time ingestion, BERT for sentiment classification, BART for abstractive summarisation, and GPT-3.5 for actionable insight generation — enabling educators to surface learning trends across thousands of responses.",
    tags: ["Apache Kafka", "BERT", "BART", "GPT-3.5", "Python", "NLP"],
    springerUrl: "https://link.springer.com/chapter/10.1007/978-981-96-0201-8_50",
    venue: "ICONWIL 2024 · Springer",
    year: 2025,
  },
  {
    title: "Multi-variant Facial Age Progression with GANs",
    description:
      "Developed a GAN-based system for realistic facial age progression to assist in missing-persons identification. A genetic algorithm tunes the GAN's hyperparameters across multiple demographic variants, producing age-progressed images that span decades from a single input photo with higher fidelity than prior baselines.",
    tags: ["GANs", "Genetic Algorithm", "Generative AI", "PyTorch", "Computer Vision"],
    springerUrl: "https://link.springer.com/chapter/10.1007/978-981-96-4679-1_5",
    venue: "ERCICA 2024 · Springer",
    year: 2025,
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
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
          <h2 id="projects-heading" className="section-heading">
            Projects
          </h2>
          <div className="section-heading-underline" aria-hidden="true" />
        </motion.div>

        {/* Project grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2"
        >
          {PROJECTS.map((project, idx) => (
            <motion.div key={idx} variants={cardVariants}>
              <Card className="flex h-full flex-col">
                <CardHeader className="pb-3">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:border-blue-700/50 dark:bg-blue-950/30 dark:text-blue-400">
                      Published Research
                    </span>
                    <span className="text-xs text-gray-400 dark:text-gray-500">
                      {project.year}
                    </span>
                  </div>
                  <CardTitle className="text-base">{project.title}</CardTitle>
                  <p className="text-xs font-medium text-accent dark:text-blue-400 mt-1">
                    {project.venue}
                  </p>
                </CardHeader>

                <CardContent className="flex-1">
                  <CardDescription className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {project.description}
                  </CardDescription>

                  {/* Tech stack */}
                  <ul
                    role="list"
                    aria-label="Technologies used"
                    className="mt-4 flex flex-wrap gap-1.5"
                  >
                    {project.tags.map((tag) => (
                      <li key={tag}>
                        <Badge variant="secondary">{tag}</Badge>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter>
                  <a
                    href={project.springerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View "${project.title}" on Springer (opens in new tab)`}
                    className="w-full"
                  >
                    <Button variant="outline" size="sm" className="w-full">
                      <ExternalLink size={14} aria-hidden="true" />
                      View on Springer
                    </Button>
                  </a>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
          <motion.div variants={cardVariants}>
            <Card className="flex h-full flex-col">
              <CardHeader className="pb-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:border-blue-700/50 dark:bg-blue-950/30 dark:text-blue-400">Interactive Project</span>
                  <span className="text-xs text-gray-400 dark:text-gray-500">Python · Web</span>
                </div>
                <CardTitle className="text-base">Scientific Calculator</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">A responsive scientific calculator with trigonometric, logarithmic, hyperbolic, and arithmetic operations.</CardDescription>
                <ul role="list" aria-label="Technologies used" className="mt-4 flex flex-wrap gap-1.5">{["Python", "Next.js", "TypeScript", "Math"].map(tag => <li key={tag}><Badge variant="secondary">{tag}</Badge></li>)}</ul>
              </CardContent>
              <CardFooter><Link href="/calculator" className="w-full"><Button variant="outline" size="sm" className="w-full">Open calculator <ExternalLink size={14} aria-hidden="true" /></Button></Link></CardFooter>
            </Card>
          </motion.div>
          <motion.div variants={cardVariants}>
            <Card className="flex h-full flex-col">
              <CardHeader className="pb-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:border-blue-700/50 dark:bg-blue-950/30 dark:text-blue-400">Desktop Project</span>
                  <span className="text-xs text-gray-400 dark:text-gray-500">C · GTK 3</span>
                </div>
                <CardTitle className="text-base">Simple Hash Banking Application</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">A GTK desktop banking simulator with account management, deposits, withdrawals, and local NEFT and UPI transfers.</CardDescription>
                <ul role="list" aria-label="Technologies used" className="mt-4 flex flex-wrap gap-1.5">{["C", "GTK 3", "Glade", "CSV"].map(tag => <li key={tag}><Badge variant="secondary">{tag}</Badge></li>)}</ul>
              </CardContent>
              <CardFooter><a href="https://github.com/Cdsclaudy/simple-hash-banking-application" target="_blank" rel="noopener noreferrer" className="w-full"><Button variant="outline" size="sm" className="w-full">View on GitHub <ExternalLink size={14} aria-hidden="true" /></Button></a></CardFooter>
            </Card>
          </motion.div>
          <motion.div variants={cardVariants}>
            <Card className="flex h-full flex-col">
              <CardHeader className="pb-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:border-blue-700/50 dark:bg-blue-950/30 dark:text-blue-400">Automata Project</span>
                  <span className="text-xs text-gray-400 dark:text-gray-500">Python · CLI</span>
                </div>
                <CardTitle className="text-base">NFA to DFA Converter</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">A command-line tool that accepts a finite automaton and converts it into an equivalent deterministic finite automaton using the subset construction method.</CardDescription>
                <ul role="list" aria-label="Technologies used" className="mt-4 flex flex-wrap gap-1.5">{["Python", "Automata Theory", "CLI"].map(tag => <li key={tag}><Badge variant="secondary">{tag}</Badge></li>)}</ul>
              </CardContent>
              <CardFooter><a href="https://github.com/Cdsclaudy/NFA2DFA" target="_blank" rel="noopener noreferrer" className="w-full"><Button variant="outline" size="sm" className="w-full">View on GitHub <ExternalLink size={14} aria-hidden="true" /></Button></a></CardFooter>
            </Card>
          </motion.div>
          <motion.div variants={cardVariants}>
            <Card className="flex h-full flex-col">
              <CardHeader className="pb-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:border-blue-700/50 dark:bg-blue-950/30 dark:text-blue-400">Automata Project</span>
                  <span className="text-xs text-gray-400 dark:text-gray-500">Python · Graphviz</span>
                </div>
                <CardTitle className="text-base">Regular Grammar to NFA</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">A Python command-line tool that turns productions from a regular grammar into a finite automaton diagram and renders the result as a PDF.</CardDescription>
                <ul role="list" aria-label="Technologies used" className="mt-4 flex flex-wrap gap-1.5">{["Python", "Graphviz", "Automata Theory"].map(tag => <li key={tag}><Badge variant="secondary">{tag}</Badge></li>)}</ul>
              </CardContent>
              <CardFooter><a href="https://github.com/Cdsclaudy/RG2NFA" target="_blank" rel="noopener noreferrer" className="w-full"><Button variant="outline" size="sm" className="w-full">View on GitHub <ExternalLink size={14} aria-hidden="true" /></Button></a></CardFooter>
            </Card>
          </motion.div>
          <motion.div variants={cardVariants}>
            <Card className="flex h-full flex-col">
              <CardHeader className="pb-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:border-blue-700/50 dark:bg-blue-950/30 dark:text-blue-400">Digital Design Project</span>
                  <span className="text-xs text-gray-400 dark:text-gray-500">Verilog · Icarus Verilog</span>
                </div>
                <CardTitle className="text-base">2-by-3 Frequency Divider</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">A digital frequency divider that supports divide-by-2 and divide-by-3 modes, controlled by a modulus input and verified with Verilog testbenches.</CardDescription>
                <ul role="list" aria-label="Technologies used" className="mt-4 flex flex-wrap gap-1.5">{["Verilog", "Digital Logic", "Icarus Verilog"].map(tag => <li key={tag}><Badge variant="secondary">{tag}</Badge></li>)}</ul>
              </CardContent>
              <CardFooter><a href="https://github.com/Cdsclaudy/2-by-3-frequency-divider" target="_blank" rel="noopener noreferrer" className="w-full"><Button variant="outline" size="sm" className="w-full">View on GitHub <ExternalLink size={14} aria-hidden="true" /></Button></a></CardFooter>
            </Card>
          </motion.div>
          <motion.div variants={cardVariants}>
            <Card className="flex h-full flex-col">
              <CardHeader className="pb-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:border-blue-700/50 dark:bg-blue-950/30 dark:text-blue-400">Embedded Systems Project</span>
                  <span className="text-xs text-gray-400 dark:text-gray-500">Arduino · C++</span>
                </div>
                <CardTitle className="text-base">Arduino Car Safety System</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">An Arduino-based safety monitor that uses flame, water, ultrasonic, and motion sensors to detect hazards, display alerts on an LCD, and signal for help with an SOS LED.</CardDescription>
                <ul role="list" aria-label="Technologies used" className="mt-4 flex flex-wrap gap-1.5">{["Arduino", "Embedded Systems", "Sensors", "C++"].map(tag => <li key={tag}><Badge variant="secondary">{tag}</Badge></li>)}</ul>
              </CardContent>
              <CardFooter><a href="https://github.com/Cdsclaudy/CarSafetySystem" target="_blank" rel="noopener noreferrer" className="w-full"><Button variant="outline" size="sm" className="w-full">View on GitHub <ExternalLink size={14} aria-hidden="true" /></Button></a></CardFooter>
            </Card>
          </motion.div>
          <motion.div variants={cardVariants}>
            <Card className="flex h-full flex-col">
              <CardHeader className="pb-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:border-blue-700/50 dark:bg-blue-950/30 dark:text-blue-400">Full Stack Project</span>
                  <span className="text-xs text-gray-400 dark:text-gray-500">React · Node.js · MySQL</span>
                </div>
                <CardTitle className="text-base">Food Delivery Platform</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">A full-stack ordering platform that connects customers, restaurants, and delivery partners. Customers can browse menus and track orders, while restaurant partners manage dishes and incoming requests through a React interface and Express API backed by MySQL.</CardDescription>
                <ul role="list" aria-label="Technologies used" className="mt-4 flex flex-wrap gap-1.5">{["React", "Node.js", "Express", "MySQL", "REST API"].map(tag => <li key={tag}><Badge variant="secondary">{tag}</Badge></li>)}</ul>
              </CardContent>
              <CardFooter><a href="https://github.com/Cdsclaudy/food-delivery-site-fullstack" target="_blank" rel="noopener noreferrer" className="w-full"><Button variant="outline" size="sm" className="w-full">View on GitHub <ExternalLink size={14} aria-hidden="true" /></Button></a></CardFooter>
            </Card>
          </motion.div>
          <motion.div variants={cardVariants}>
            <Card className="flex h-full flex-col">
              <CardHeader className="pb-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-700 dark:border-amber-700/50 dark:bg-amber-950/30 dark:text-amber-400">18+ · Educational Prototype</span>
                  <span className="text-xs text-gray-400 dark:text-gray-500">Python · TensorFlow · PyQt</span>
                </div>
                <CardTitle className="text-base">Video Anomaly Detection Prototype</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">An educational computer-vision project with DenseNet training notebooks and a desktop demo for classifying video frames into anomaly categories.</CardDescription>
                <ul role="list" aria-label="Technologies used" className="mt-4 flex flex-wrap gap-1.5">{["Python", "TensorFlow", "DenseNet", "Computer Vision", "PyQt"].map(tag => <li key={tag}><Badge variant="secondary">{tag}</Badge></li>)}</ul>
                <p className="mt-4 rounded-md border border-amber-300/70 bg-amber-50/70 px-3 py-2 text-xs leading-relaxed text-amber-900 dark:border-amber-700/50 dark:bg-amber-950/20 dark:text-amber-200"><strong>18+ only.</strong> Experimental and may produce inaccurate or biased results. Not a reliable crime detector; never treat its output as evidence or the sole basis for surveillance, safety, legal, or emergency decisions.</p>
              </CardContent>
              <CardFooter><a href="https://github.com/Cdsclaudy/crime-detection-cv" target="_blank" rel="noopener noreferrer" className="w-full"><Button variant="outline" size="sm" className="w-full">View on GitHub <ExternalLink size={14} aria-hidden="true" /></Button></a></CardFooter>
            </Card>
          </motion.div>
          <motion.div variants={cardVariants}>
            <Card className="flex h-full flex-col">
              <CardHeader className="pb-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:border-blue-700/50 dark:bg-blue-950/30 dark:text-blue-400">Mobile App</span>
                  <span className="text-xs text-gray-400 dark:text-gray-500">Flutter · Dart · PocketBase</span>
                </div>
                <CardTitle className="text-base">Competitive Programming Collaborator</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">A Flutter app for discovering live programming contests and connecting programmers with recruiters. Users can create role-specific profiles, explore programmer profiles, and open LinkedIn pages, with contest listings fetched from Kontests.net.</CardDescription>
                <ul role="list" aria-label="Technologies used" className="mt-4 flex flex-wrap gap-1.5">{["Flutter", "Dart", "PocketBase", "REST API", "Android"].map(tag => <li key={tag}><Badge variant="secondary">{tag}</Badge></li>)}</ul>
                <p className="mt-4 text-xs leading-relaxed text-gray-500 dark:text-gray-400">Portfolio prototype; authentication and account handling need further hardening before production use.</p>
              </CardContent>
              <CardFooter><a href="https://github.com/Cdsclaudy/competitive-programming-collaborator-app" target="_blank" rel="noopener noreferrer" className="w-full"><Button variant="outline" size="sm" className="w-full">View on GitHub <ExternalLink size={14} aria-hidden="true" /></Button></a></CardFooter>
            </Card>
          </motion.div>
          <motion.div variants={cardVariants}>
            <Card className="flex h-full flex-col">
              <CardHeader className="pb-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:border-blue-700/50 dark:bg-blue-950/30 dark:text-blue-400">Machine Learning Research</span>
                  <span className="text-xs text-gray-400 dark:text-gray-500">Python · scikit-learn · Jupyter</span>
                </div>
                <CardTitle className="text-base">Corporate Financial Distress Analysis</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">An interpretable machine-learning study of company-level financial indicators and distress scores. The analysis compares regression and ensemble approaches, accounts for class imbalance, and evaluates a company-separated holdout to reduce leakage across records from the same firm.</CardDescription>
                <ul role="list" aria-label="Technologies used" className="mt-4 flex flex-wrap gap-1.5">{["Python", "scikit-learn", "Pandas", "Jupyter", "Machine Learning"].map(tag => <li key={tag}><Badge variant="secondary">{tag}</Badge></li>)}</ul>
                <p className="mt-4 text-xs leading-relaxed text-gray-500 dark:text-gray-400">Academic analysis only. Results are limited by the small, imbalanced dataset and are not financial advice or a validated basis for lending or investment decisions.</p>
              </CardContent>
              <CardFooter><a href="https://github.com/Cdsclaudy/financial-distress-prediction" target="_blank" rel="noopener noreferrer" className="w-full"><Button variant="outline" size="sm" className="w-full">View on GitHub <ExternalLink size={14} aria-hidden="true" /></Button></a></CardFooter>
            </Card>
          </motion.div>
          <motion.div variants={cardVariants}>
            <Card className="flex h-full flex-col">
              <CardHeader className="pb-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:border-blue-700/50 dark:bg-blue-950/30 dark:text-blue-400">Distributed Systems Project</span>
                  <span className="text-xs text-gray-400 dark:text-gray-500">Python · PyQt</span>
                </div>
                <CardTitle className="text-base">MRAlt: Local MapReduce Workbench</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">A desktop learning workbench for exploring MapReduce on a local machine. A coordinator partitions input across worker processes, runs user supplied mapper and reducer scripts, and provides a GUI for file storage, job output, and logs.</CardDescription>
                <ul role="list" aria-label="Technologies used" className="mt-4 flex flex-wrap gap-1.5">{["Python", "PyQt", "MapReduce", "Multiprocessing"].map(tag => <li key={tag}><Badge variant="secondary">{tag}</Badge></li>)}</ul>
                <p className="mt-4 text-xs leading-relaxed text-gray-500 dark:text-gray-400">Local educational prototype; it does not provide multi-machine networking or production-grade fault recovery.</p>
              </CardContent>
              <CardFooter><a href="https://github.com/Cdsclaudy/MRAlt" target="_blank" rel="noopener noreferrer" className="w-full"><Button variant="outline" size="sm" className="w-full">View on GitHub <ExternalLink size={14} aria-hidden="true" /></Button></a></CardFooter>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
