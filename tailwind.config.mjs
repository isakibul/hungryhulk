/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {},
    fontFamily: {
      rubik: ["var(--font-rubik)", "Rubik", "sans-serif"],
      righteous: ["var(--font-righteous)", "Righteous", "cursive"],
    },
    colors: {
      yellow: "#facc15",
      white: "#ffffff",
      amber: "#78350f",
      black: "#000000",
      gray: "#4b5540",
      stone: "#f5f5f4",
    },
  },
  plugins: [],
};
