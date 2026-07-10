import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#08111f",
        surface: "#0f1b2d",
        primary: "#38bdf8",
        muted: "#94a3b8"
      },
      boxShadow: {
        glow: "0 0 35px rgba(56, 189, 248, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
