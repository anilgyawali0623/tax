/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        gold: {
          400: '#C9A84C',
          500: '#B8922A',
          600: '#9A7A1E',
        },
        navy: {
          800: '#0F1E3C',
          900: '#0A1428',
          950: '#060D1C',
        }
      }
    },
  },
  plugins: [],
};
