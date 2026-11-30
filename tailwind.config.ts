import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Space Grotesk", "Segoe UI", "system-ui", "sans-serif"],
        sans: ["Inter", "Segoe UI", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Cascadia Code", "Fira Code", "monospace"],
      },
      colors: {
        "mj-bg": "#07060b",
        "mj-surface": "#120f1c",
        "mj-gold": "#f5c542",
        "mj-crimson": "#e11d48",
        "mj-silver": "#f8fafc",
        "mj-magenta": "#c026d3",
      },
      boxShadow: {
        "stage-gold":
          "0 0 26px rgba(245, 197, 66, 0.28), inset 0 0 14px rgba(245, 197, 66, 0.08)",
        "stage-crimson":
          "0 0 26px rgba(225, 29, 72, 0.28), inset 0 0 14px rgba(225, 29, 72, 0.08)",
        "stage-spotlight":
          "0 0 40px rgba(248, 250, 252, 0.2), inset 0 0 18px rgba(245, 197, 66, 0.12)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
        scan: "scan 8s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
