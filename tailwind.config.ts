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
        "cyber-bg": "#05070d",
        "cyber-surface": "#0b1120",
        "cyber-cyan": "#00f0ff",
        "cyber-emerald": "#10ff88",
        "cyber-violet": "#a855f7",
      },
      boxShadow: {
        "neon-cyan": "0 0 24px rgba(0, 240, 255, 0.28), inset 0 0 12px rgba(0, 240, 255, 0.08)",
        "neon-emerald": "0 0 24px rgba(16, 255, 136, 0.24), inset 0 0 12px rgba(16, 255, 136, 0.08)",
        "neon-violet": "0 0 24px rgba(168, 85, 247, 0.28), inset 0 0 12px rgba(168, 85, 247, 0.08)",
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
