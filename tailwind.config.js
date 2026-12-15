/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        saffron: { DEFAULT: "#f59e0b", dark: "#d97706" },
        cosmos: { DEFAULT: "#140a28", card: "#221638", line: "#3d2f66", glow: "#f59e0b22" },
        jyoti: { DEFAULT: "#a78bfa", soft: "#6366f1" },
      },
      fontFamily: {
        deva: ['"Noto Sans Devanagari"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};