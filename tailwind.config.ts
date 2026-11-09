import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        lacquer: {
          950: "#0c0a09",
          900: "#14110f",
          800: "#1e1916",
          700: "#2b241f",
        },
        dongson: {
          light: "#f6d586",
          DEFAULT: "#e0b252",
          dark: "#a67821",
        },
        vermilion: {
          light: "#e65c4c",
          DEFAULT: "#c93b2b",
          dark: "#8c1d12",
        },
        jade: {
          light: "#4cb59c",
          DEFAULT: "#2d8a74",
          dark: "#1b5e4e",
        },
      },
      fontFamily: {
        display: ["var(--font-be-vietnam)", "Arial", "sans-serif"],
        sans: ["var(--font-be-vietnam)", "Arial", "sans-serif"],
      },
      animation: {
        "spin-slow": "spin 60s linear infinite",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};
export default config;
