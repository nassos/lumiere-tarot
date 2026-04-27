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
        lumiere: {
          pink: {
            50: "#fdf3f7",
            100: "#fbe6ee",
            200: "#f5cfde",
            300: "#eeb1c8",
            400: "#e58faf",
          },
          lavender: {
            50: "#f7f0fa",
            100: "#ece1f3",
            200: "#dcc6e7",
            300: "#c8a5d6",
            400: "#b385c2",
          },
          purple: {
            400: "#9a7fc8",
            500: "#8568b8",
            600: "#7257a3",
            700: "#5e448a",
            800: "#48346b",
          },
          rose: {
            300: "#f0bcd6",
            400: "#e9a3c8",
            500: "#dd87b3",
            600: "#c66b9a",
          },
          gold: "#c9a963",
          ink: "#2f2350",
          mute: "#7a6f8e",
          surface: "#ffffff",
          subtle: "#fbf6fa",
        },
      },
      fontFamily: {
        serif: [
          "var(--font-cormorant)",
          "var(--font-noto-serif-jp)",
          "serif",
        ],
        sans: [
          "var(--font-noto-sans-jp)",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 8px 32px -12px rgba(133, 104, 184, 0.18)",
        "card-lg": "0 24px 60px -20px rgba(133, 104, 184, 0.28)",
        glow: "0 12px 40px -12px rgba(221, 135, 179, 0.45)",
      },
      backgroundImage: {
        "lumiere-page":
          "radial-gradient(ellipse at 20% 0%, #fbe6ee 0%, transparent 45%), radial-gradient(ellipse at 80% 30%, #ece1f3 0%, transparent 50%), linear-gradient(180deg, #fdf3f7 0%, #f5e9f2 60%, #ece1f3 100%)",
        "lumiere-cta":
          "linear-gradient(135deg, #5e448a 0%, #7257a3 50%, #8568b8 100%)",
        "lumiere-button":
          "linear-gradient(135deg, #e9a3c8 0%, #dd87b3 100%)",
        "lumiere-card-feature":
          "linear-gradient(180deg, #ffffff 0%, #fbf2f7 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
