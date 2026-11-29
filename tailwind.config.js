/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        ink: '#0c0b0a',
        gold: '#c9a96e',
      },
      fontFamily: {
        askan: ['"Askan Light"', '"Cormorant Garamond"', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
};
