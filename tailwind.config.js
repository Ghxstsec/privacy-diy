/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './assets/js/**/*.js', './data/**/*.js'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Inter', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      colors: {
        ink: { 950: '#07090c', 900: '#0d1117', 850: '#11161d', 800: '#161c24', 700: '#222b36', 600: '#334155' },
        acid: { 400: '#a3e635', 500: '#84cc16' },
      },
    },
  },
  plugins: [],
};
