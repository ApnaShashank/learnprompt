import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* Core surfaces */
        "background":                 "#09090b",
        "surface":                    "#09090b",
        "surface-container":          "#111113",
        "surface-container-high":     "#18181b",
        "surface-container-highest":  "#222226",
        "surface-container-low":      "#0d0d0f",
        "surface-container-lowest":   "#050507",

        /* Borders */
        "outline-variant": "#1f1f23",
        "outline":         "#2e2e33",

        /* Text */
        "on-surface":         "#fafafa",
        "on-surface-variant": "#71717a",
        "on-background":      "#fafafa",

        /* Accent — Indigo */
        "primary":               "#6366f1",
        "on-primary":            "#ffffff",
        "primary-container":     "#1e1b4b",
        "on-primary-container":  "#c7d2fe",

        /* Secondary */
        "secondary":    "#3f3f46",
        "on-secondary": "#fafafa",

        /* Tertiary */
        "tertiary":           "#a78bfa",
        "tertiary-container": "#2e1065",

        /* Error */
        "error":           "#ef4444",
        "on-error":        "#ffffff",
        "error-container": "#3b0c0c",

        /* Inverse */
        "inverse-surface":    "#fafafa",
        "inverse-on-surface": "#09090b",
      },
      fontFamily: {
        headline: ["Inter", "system-ui", "sans-serif"],
        body:     ["Inter", "system-ui", "sans-serif"],
        mono:     ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      borderRadius: {
        DEFAULT: "0.375rem",
        sm:     "0.25rem",
        md:     "0.375rem",
        lg:     "0.5rem",
        xl:     "0.75rem",
        "2xl":  "1rem",
        full:   "9999px",
      },
      fontSize: {
        "2xs": "0.6875rem",
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
    require("@tailwindcss/forms"),
    require("@tailwindcss/container-queries"),
  ],
} satisfies Config;
