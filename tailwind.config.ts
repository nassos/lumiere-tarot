import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          950: "#0a0817",
          900: "#100c24",
          800: "#1a1438",
          700: "#241c4d",
        },
        mystic: {
          gold: "#d4b46a",
          rose: "#c98ba8",
          violet: "#9d6ee0",
        },
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "'Noto Serif JP'", "serif"],
        sans: ["'Noto Sans JP'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 32px rgba(212, 180, 106, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
