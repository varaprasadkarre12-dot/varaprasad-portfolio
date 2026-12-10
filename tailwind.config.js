/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#14243A', deep: '#0E1A2B', soft: '#1E3350' },
        ivory: '#F7F5F0',
        gold: { DEFAULT: '#B69A62', light: '#D4BE8E' },
        charcoal: '#292929',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      maxWidth: { page: '1180px' },
    },
  },
  plugins: [],
};
