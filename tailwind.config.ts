import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary Cinematic Emerald Design System
        ghr: {
          black: "#030705",
          forest: "#06140D",
          "emerald-dark": "#062B18",
          surface: "#0A1B12",
          elevated: "#0F261A",
          border: "#1A3A29",
          emerald: "#00C875",
          "emerald-hover": "#00B066",
          neon: "#39FF88",
          soft: "#A7FFC9",
          muted: "#A3B5AA",
          white: "#FFFFFF",
        },
        // Compatibility semantic tokens mapped seamlessly to the emerald enterprise identity
        brand: {
          blue: "#00C875",
          "blue-hover": "#00A862",
          "blue-light": "#E6FBF1",
          dark: "#062B18",
          "dark-hover": "#041E11",
          charcoal: "#06140D",
          "charcoal-deep": "#030705",
          "charcoal-light": "#0F261A",
          orange: "#F59E0B",
          "orange-hover": "#D98206",
          "orange-accent": "#E85D2A",
          surface: "#F2F7F4",
        },
        corp: {
          navy: "#062B18",
          "deep-navy": "#0A3820",
          blue: "#00C875",
          sky: "#39FF88",
          teal: "#00A862",
          orange: "#F59E0B",
          bg: "#F2F7F4",
          surface: "#FFFFFF",
          ink: "#091710",
          muted: "#546B5E",
          border: "#D8E5DD",
          "dark-bg": "#030705",
          "dark-sidebar": "#06140D",
          "dark-card": "#0A1B12",
          "dark-surface": "#0F261A",
          "dark-ink": "#FFFFFF",
          "dark-muted": "#A3B5AA",
          "dark-border": "#1B3B2B",
        },
      },
      fontFamily: {
        sans: ["var(--font-open-sans)", "system-ui", "sans-serif"],
        heading: ["var(--font-montserrat)", "var(--font-open-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 24px -4px rgba(3, 7, 5, 0.10)",
        elevated: "0 18px 50px -12px rgba(3, 7, 5, 0.28)",
        header: "0 2px 16px rgba(3, 7, 5, 0.08)",
        "glow-sm": "0 0 24px -6px rgba(0, 200, 117, 0.45)",
        "glow-md": "0 0 42px -10px rgba(57, 255, 136, 0.42)",
        "glow-lg": "0 0 80px -12px rgba(0, 200, 117, 0.48)",
        "glass-dark": "0 24px 64px -20px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(167, 255, 201, 0.14)",
      },
      backgroundImage: {
        "emerald-radial":
          "radial-gradient(circle at 50% 50%, rgba(0, 200, 117, 0.20) 0%, rgba(6, 43, 24, 0.12) 38%, rgba(3, 7, 5, 0) 70%)",
        "emerald-beam":
          "linear-gradient(180deg, rgba(57, 255, 136, 0) 0%, rgba(0, 200, 117, 0.55) 48%, rgba(57, 255, 136, 0) 100%)",
        "glass-emerald":
          "linear-gradient(145deg, rgba(16, 44, 29, 0.52) 0%, rgba(6, 20, 13, 0.72) 100%)",
      },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
