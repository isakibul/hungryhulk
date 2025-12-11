/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-space-grotesk)", "Space Grotesk", "sans-serif"],
        display: ["var(--font-space-grotesk)", "Space Grotesk", "sans-serif"],
        rubik: ["var(--font-space-grotesk)", "Space Grotesk", "sans-serif"],
        righteous: ["var(--font-space-grotesk)", "Space Grotesk", "sans-serif"],
      },
      colors: {
        yellow: "#f59e0b",
        white: "#ffffff",
        amber: "#92400e",
        espresso: "#1c1917",
        cream: "#faf7f2",
        black: "#171717",
        gray: "#57534e",
        stone: "#faf7f2",
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(28, 25, 23, 0.08)",
        elevated: "0 20px 45px -15px rgba(28, 25, 23, 0.14)",
      },
    },
  },
  plugins: [],
};
