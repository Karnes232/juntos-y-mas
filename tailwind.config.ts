import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx}"],

  theme: {
    extend: {
      /*
       * ─── Brand Colors ──────────────────────────────────────
       * Primary purple tones from the logo
       */
      colors: {
        "purple-deep": "#3B0A6B",
        "purple-accent": "#5B189B",
        "purple-light": "#7B2FBB",
        "purple-glow": "#9B4FDB",

        gold: "#D4AF37",
        "gold-soft": "#F0C75E",
        "gold-dark": "#B8960F",

        silver: "#D9D9D9",

        dark: "#0B0B0B",
        "dark-card": "#141414",
        "dark-surface": "#1A1A1A",
        "dark-border": "#2A2A2A",
      },

      /*
       * ─── Typography ────────────────────────────────────────
       * Poppins  → headings & brand elements
       * Inter    → body text
       * Great Vibes → decorative accent (used sparingly)
       */
      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
        accent: ["Great Vibes", "cursive"],
      },

      /*
       * ─── Animations ────────────────────────────────────────
       */
      keyframes: {
        "fade-in-up": {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(212, 175, 55, 0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(212, 175, 55, 0.6)" },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 0.8s ease-out forwards",
        "fade-in": "fade-in 0.6s ease-out forwards",
        shimmer: "shimmer 3s linear infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
      },
    },
  },
};

export default config;
