import type { Metadata } from "next";
import ScientificCalculator from "@/components/ScientificCalculator";

export const metadata: Metadata = {
  title: "Scientific Calculator | Claudius D'Souza",
  description: "An interactive scientific calculator project.",
};

export default function CalculatorPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12 dark:bg-gray-950 sm:py-20">
      <div className="container-narrow">
        <a href="/#projects" className="mb-8 inline-block text-sm font-medium text-accent hover:underline">← Back to projects</a>
        <ScientificCalculator />
      </div>
    </main>
  );
}
