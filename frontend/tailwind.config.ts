import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: {
          bg: "#0B1120",
          surface: "#111827",
          primary: "#6366F1",
          secondary: "#8B5CF6",
          text: "#F8FAFC",
        },
        daylight: {
          bg: "#F8FAFC",
          surface: "#FFFFFF",
          primary: "#4F46E5",
          secondary: "#7C3AED",
          text: "#0F172A",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Outfit", "Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
