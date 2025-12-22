/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-neon': '#00f3ff',
        'brand-purple': '#bc13fe',
        'brand-dark': '#050510',
      },
    },
  },
  plugins: [],
}
