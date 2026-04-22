import type { Config } from "tailwindcss";

/**
 * Light "Ministry of Culture" theme:
 * Cream/white canvas with warm amber primary accent (derived from the
 * ministry logo), deep-navy headings, and heritage-orange for emphasis.
 */
const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#081821",
          900: "#0F2E3D",
          800: "#173A4A",
          700: "#264C60",
          600: "#3A6E82",
          500: "#5A8599",
        },
        amber: {
          50: "#FBF5EA",
          100: "#F5E7CE",
          200: "#ECD3A8",
          300: "#E0BB7F",
          400: "#D4A574",
          500: "#C98A2E", // primary accent (logo gold)
          600: "#A7721F",
          700: "#7D5516",
        },
        orange: {
          50: "#FDECE4",
          500: "#E05A2C",
          600: "#B8441E",
        },
        sand: {
          100: "#FBF7EF",
          300: "#F1E8D6",
          500: "#E6D3B1",
        },
        clay: "#9C4A32",
        earth: "#6B3E2E",
        /* Neutral scale tuned for light theme */
        ink: {
          50: "#FAFAF7", // app bg
          100: "#F4F2ED", // subtle fills
          200: "#E8E6E0", // borders
          300: "#D1CFC8", // subtle dividers
          400: "#9AA2AA", // disabled / icons
          500: "#6B7480", // secondary text
          600: "#4B5563", // body
          700: "#374151", // strong body
          800: "#1F2937", // dark text
          900: "#0F2E3D", // headings
        },
        /* Legacy tokens remapped to the light palette so existing classes
           inherit the new look without edits. */
        saudi: {
          green: "#C98A2E",
          dark: "#0F2E3D",
          deeper: "#081821",
          gold: "#C98A2E",
          goldDark: "#A7721F",
          sand: "#E6D3B1",
          light: "rgba(201, 138, 46, 0.08)",
        },
        status: {
          success: "#6B8E4E", // olive — heritage green
          warning: "#C98A2E", // amber — matches primary accent
          error: "#E05A2C", // burnt orange
          info: "#B8895A", // warm tan (replaces bright blue)
        },
      },
      fontFamily: {
        arabic: ["var(--font-ibm-arabic)", "IBM Plex Sans Arabic", "serif"],
        ui: ["var(--font-ibm-arabic)", "IBM Plex Sans Arabic", "sans-serif"],
        latin: ["var(--font-inter)", "Inter", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      fontSize: {
        "display-xl": ["3.5rem", { lineHeight: "1.05", letterSpacing: "-0.01em" }],
        "display-lg": ["2.75rem", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
        "display-md": ["2rem", { lineHeight: "1.15", letterSpacing: "-0.005em" }],
      },
      letterSpacing: {
        "super-tight": "-0.015em",
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 46, 61, 0.04)",
        cardHover: "0 4px 14px rgba(15, 46, 61, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
