/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f3f0',
          100: '#e8e4dd',
          200: '#d4cdc2',
          300: '#b8ad9c',
          400: '#9a8b76',
          500: '#7d6b55',
          600: '#635443',
          700: '#4a3f33',
          800: '#352d24',
          900: '#1e1a14',
          950: '#0f0d0a',
        },
        surface: {
          DEFAULT: '#141218',
          light: '#1e1b24',
          lighter: '#2a2633',
        },
        accent: '#c8a96e',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
