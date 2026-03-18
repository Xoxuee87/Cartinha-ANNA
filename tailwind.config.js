/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'handwriting': ['"Dancing Script"', 'cursive'],
        'elegant': ['"Cormorant Garamond"', 'serif'],
      },
      colors: {
        'paper': '#f5f0e8',
        'ink': '#2c2c2c',
        'gold': '#d4af37',
        'cream': '#faf8f5',
      },
    },
  },
  plugins: [],
}
