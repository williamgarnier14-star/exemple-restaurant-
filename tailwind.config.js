/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html', './main.js'],
  theme: {
    extend: {
      // Direction « Noir encre & or doux » (gastronomie)
      colors: {
        surface: '#0c0b0a',
        raised: '#151311',
        ink: '#f4efe6',
        muted: '#a8a196',
        accent: '#c9a96e',
        'accent-soft': '#e3cc9c',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.23, 1, 0.32, 1)',
        'in-out': 'cubic-bezier(0.77, 0, 0.175, 1)',
        drawer: 'cubic-bezier(0.32, 0.72, 0, 1)',
      },
    },
  },
  plugins: [],
};
