/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: '#131218', // page background
        ivory: '#eee8dc', // primary text
        muted: '#aaa395', // secondary text
        faint: '#726c62', // tertiary text
        line: 'rgba(238, 232, 220, 0.14)', // hairlines
        gold: '#d8b88a', // quiet accent
        blob: {
          amber: '#e9ad62',
          rose: '#d9616c',
          lilac: '#9d80d2',
        },
      },
      fontFamily: {
        // Cormorant for display, EB Garamond for reading text: both classic book/invitation faces.
        display: ['"Cormorant Garamond"', '"EB Garamond"', 'Georgia', 'serif'],
        serif: ['"EB Garamond"', 'Georgia', 'serif'],
        sans: ['"EB Garamond"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
