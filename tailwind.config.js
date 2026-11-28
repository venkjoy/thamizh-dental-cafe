/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        olive: "#45472A",
        burgundy: "#641D25",
        cream: "#E9DDC5",
        paper: "#F5F0E6",
        gold: "#C5A46D"
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Manrope", "Arial", "sans-serif"]
      }
    }
  },
  plugins: []
};