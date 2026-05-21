/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#C9A84C', // Luxury Gold
          dark: '#A8893A',    // Dark Gold
          light: '#FDF8EC',   // Cream/Light Gold
        },
        luxury: {
          dark:  '#0D0D0D',   // Near Black
          card:  '#1A1A1A',   // Dark card
          muted: '#6B6B6B',   // Muted grey
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
      }
    },
  },
  plugins: [],
}
