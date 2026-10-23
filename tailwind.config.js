/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Navy palette: DEFAULT/light/dark for fills, `text` for accents on black
        brand: {
          DEFAULT: '#1e3a8a',
          light: '#2b4fb5',
          dark: '#14275e',
          text: '#7b9cff',
        },
        surface: {
          DEFAULT: '#141414',
          raised: '#1c1c1c',
          high: '#262626',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        sans: ['Inter', '"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
