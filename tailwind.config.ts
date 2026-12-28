import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/config/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          bg: "#111215",
          surface: "#1B1D22",
          elevated: "#22252C",
          border: "#2A2D35",
          muted: "#6B7280",
        },
        coral: {
          DEFAULT: "#F26444",
          hover: "#FF7657",
        },
        parchment: {
          bg: "#F8F5EE",
          surface: "#EFEAE0",
          ink: "#1A1917",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "monospace"],
        grotesk: ["var(--font-grotesk)", "var(--font-sans)", "sans-serif"],
        broadsheet: ["var(--font-broadsheet)", "var(--font-serif)", "serif"],
      },
      boxShadow: {
        glow: "0 0 32px -4px var(--glow-color, rgba(245, 158, 11, 0.35))",
      },
    },
  },
  plugins: [],
};

export default config;
