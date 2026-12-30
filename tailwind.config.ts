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
        // Primary Global HR Cinematic Blue / Silver / Gold Design System
        ghr: {
          black: "#050506",
          midnight: "#070B14",
          forest: "#0D0D10",
          "emerald-dark": "#0C2340",
          surface: "#121216",
          elevated: "#18181B",
          border: "#27272A",
          primary: "#0284C7",
          accent: "#0EA5E9",
          highlight: "#38BDF8",
          gold: "#F5B942",
          "gold-soft": "#FDE68A",
          "gold-muted": "#D4A14A",
          emerald: "#0284C7",
          "emerald-hover": "#0369A1",
          neon: "#38BDF8",
          soft: "#BAE6FD",
          muted: "#A1A1AA",
          white: "#FFFFFF",
        },
        // Compatibility semantic tokens mapped cleanly to Global HR's blue-white-gold identity
        brand: {
          blue: "#0284C7",
          "blue-hover": "#0369A1",
          "blue-light": "#E6F3FF",
          dark: "#0C2340",
          "dark-hover": "#08182C",
          charcoal: "#0C2340",
          "charcoal-deep": "#050506",
          "charcoal-light": "#18181B",
          orange: "#F5B942",
          "orange-hover": "#D4A14A",
          "orange-accent": "#0EA5E9",
          gold: "#F5B942",
          surface: "#F0F7FF",
        },
        corp: {
          navy: "#0C2340",
          "deep-navy": "#08182C",
          blue: "#0284C7",
          sky: "#38BDF8",
          teal: "#0EA5E9",
          gold: "#F5B942",
          orange: "#F5B942",
          bg: "#F0F7FF",
          surface: "#FFFFFF",
          ink: "#0C2340",
          muted: "#4A6580",
          border: "#CFE4F7",
          "dark-bg": "#050506",
          "dark-sidebar": "#0D0D10",
          "dark-card": "#121216",
          "dark-surface": "#18181B",
          "dark-ink": "#FFFFFF",
          "dark-muted": "#A1A1AA",
          "dark-border": "#27272A",
        },
      },
      fontFamily: {
        sans: ["var(--font-open-sans)", "system-ui", "sans-serif"],
        heading: ["var(--font-montserrat)", "var(--font-open-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 24px -4px rgba(12, 35, 64, 0.08)",
        elevated: "0 18px 50px -12px rgba(2, 132, 199, 0.22)",
        header: "0 2px 16px rgba(2, 132, 199, 0.08)",
        "glow-sm": "0 0 24px -6px rgba(56, 189, 248, 0.45)",
        "glow-md": "0 0 42px -10px rgba(14, 165, 233, 0.42)",
        "glow-lg": "0 0 80px -12px rgba(2, 132, 199, 0.48)",
        "glow-gold": "0 0 42px -12px rgba(245, 185, 66, 0.36)",
        "glass-dark": "0 24px 64px -20px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
      },
      backgroundImage: {
        "emerald-radial":
          "radial-gradient(circle at 50% 50%, rgba(14, 165, 233, 0.22) 0%, rgba(2, 132, 199, 0.09) 40%, rgba(5, 5, 6, 0) 70%)",
        "cinema-radial":
          "radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.20) 0%, rgba(245, 185, 66, 0.08) 42%, rgba(5, 5, 6, 0) 72%)",
        "emerald-beam":
          "linear-gradient(180deg, rgba(56, 189, 248, 0) 0%, rgba(14, 165, 233, 0.55) 48%, rgba(245, 185, 66, 0) 100%)",
        "glass-emerald":
          "linear-gradient(145deg, rgba(24, 24, 27, 0.72) 0%, rgba(13, 13, 16, 0.88) 100%)",
      },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
