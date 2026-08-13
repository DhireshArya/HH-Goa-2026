import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        goa: {
          green: "#0B4B2D",
          dark: "#072D1C",
          cream: "#FAF6EE",
          yellow: "#FAD000",
          pink: "#FF007A"
        }
      }
    }
  },
  plugins: []
};

export default config;
