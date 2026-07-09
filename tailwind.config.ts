import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        border: "var(--border)",
        accent: {
          cyan: "#06b6d4",
          emerald: "#10b981",
          violet: "#8b5cf6",
          darkCyan: "#0891b2",
          darkEmerald: "#059669",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 20px rgba(6, 182, 212, 0.15)",
        "glow-emerald": "0 0 20px rgba(16, 185, 129, 0.2)",
        "glass-inset": "inset 0 1px 0 0 rgba(255, 255, 255, 0.05)",
      },
      backgroundImage: {
        "cyber-grid": "linear-gradient(rgba(18, 19, 26, 0.8) 2px, transparent 2px), linear-gradient(90deg, rgba(18, 19, 26, 0.8) 2px, transparent 2px)",
        "radial-glow": "radial-gradient(circle at center, rgba(6, 182, 212, 0.15) 0%, transparent 70%)",
      },
      animation: {
        "pulse-glow": "pulse-glow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "fade-in-up": "fade-in-up 0.5s ease-out forwards",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { opacity: "1", filter: "drop-shadow(0 0 5px rgba(6, 182, 212, 0.3))" },
          "50%": { opacity: "0.7", filter: "drop-shadow(0 0 15px rgba(6, 182, 212, 0.6))" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
