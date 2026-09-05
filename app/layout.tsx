import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

/**
 * Load Inter font via next/font — zero layout shift, self-hosted subset.
 * The CSS variable is consumed in tailwind.config.ts > fontFamily.sans.
 */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Claudius D'Souza — Full Stack Engineer",
  description:
    "Portfolio of Claudius D'Souza — Full Stack Engineer at Fidelity Investments and MSCS student at Georgia Tech. Specialising in distributed systems, big data, and cloud engineering.",
  keywords: [
    "Claudius D'Souza",
    "Full Stack Engineer",
    "Portfolio",
    "Georgia Tech",
    "Fidelity Investments",
    "Distributed Systems",
    "Spring Boot",
    "Next.js",
  ],
  authors: [{ name: "Claudius D'Souza" }],
  openGraph: {
    title: "Claudius D'Souza — Full Stack Engineer",
    description:
      "Portfolio of Claudius D'Souza — Full Stack Engineer at Fidelity Investments and MSCS student at Georgia Tech.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body>
        {/*
          ThemeProvider from next-themes:
          - attribute="class" — adds/removes the "dark" class on <html>
          - defaultTheme="system" — respects the OS preference on first visit
          - enableSystem — allows following system preference
          - disableTransitionOnChange — prevents flash of wrong theme on hydration
        */}
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
