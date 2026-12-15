/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        saffron: { DEFAULT: "#f59e0b", dark: "#d97706" },
        cosmos: { DEFAULT: "#1a1033", card: "#241a42", line: "#3d2f66" },
      },
      fontFamily: {
        deva: ['"Noto Sans Devanagari"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};