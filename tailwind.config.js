/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f5ff",
          100: "#e0ebff",
          200: "#b8d4fe",
          300: "#85b8fd",
          400: "#4a94fa",
          500: "#1a6ff5",
          600: "#0a55d1",
          700: "#0c44aa",
          800: "#103a8c",
          900: "#143374",
        },
      },
    },
  },
  plugins: [],
};