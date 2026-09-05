import type { Config } from "tailwindcss";

const config: Config = {
  // Class-based dark mode — controlled by next-themes
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      colors: {
        // Brand accent — WCAG AA compliant on both light and dark surfaces
        accent: {
          DEFAULT: "#2563EB", // blue-600: 4.6:1 on white
          hover: "#1D4ED8",   // blue-700
          light: "#DBEAFE",   // blue-100 — badge bg in light mode
          dark: "#1E3A5F",    // deep navy — badge bg in dark mode
        },
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out both",
        "slide-up": "slideUp 0.6s ease-out both",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
