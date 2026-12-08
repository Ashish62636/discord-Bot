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
        background: "#0f1b33",
        sidebar: "#12203b",
        card: {
          DEFAULT: "#162644",
          subtle: "#111d36",
          hover: "#1d3156",
        },
        brand: {
          amber: "#F57E6F",
          teal: "#5BE38B",
          red: "#FF5277",
          purple: "#9381FF",
          yellow: "#F8D66D",
        },
        surface: {
          DEFAULT: "#1d3156",
          muted: "#2f4875",
          border: "rgba(181, 206, 230, 0.16)",
          subtleBorder: "rgba(181, 206, 230, 0.08)",
        },
        content: {
          primary: "#eef5fc",
          secondary: "#B5CEE6",
          tertiary: "#7f9bb8",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        heading: ["var(--font-space-grotesk)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      boxShadow: {
        glow: "0 12px 30px rgba(245, 126, 111, 0.24)",
        "glow-teal": "0 12px 30px rgba(91, 227, 139, 0.18)",
        "glow-red": "0 12px 30px rgba(255, 82, 119, 0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
