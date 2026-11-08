/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Gemini-inspired dark palette
        terminal: '#131314', // page background
        panel: '#1e1f20', // card background
        raised: '#282a2c', // hover / inputs
        editor: '#171718', // terminal body
        titlebar: '#1e1f20', // window chrome
        line: 'rgba(255, 255, 255, 0.09)', // default border
        ink: '#e3e3e3', // primary text
        muted: '#9aa0a6', // secondary text
        accent: {
          DEFAULT: '#8ab4f8', // light blue: links, prompts, highlights
          bright: '#4285f4', // core blue
          soft: '#c58af9', // lilac
        },
        gem: {
          blue: '#4285f4',
          purple: '#9b72cb',
          pink: '#d96570',
          green: '#81c995',
          yellow: '#fdd663',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"Fira Code"', '"JetBrains Mono"', '"Cascadia Code"', 'monospace'],
      },
      keyframes: {
        blink: { '0%, 100%': { opacity: '1' }, '50%': { opacity: '0' } },
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        shimmer: { '0%': { backgroundPosition: '0% 50%' }, '100%': { backgroundPosition: '200% 50%' } },
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        'fade-in': 'fadeIn 0.8s ease-out both',
        'spin-slow': 'spin 8s linear infinite',
        shimmer: 'shimmer 6s linear infinite',
      },
    },
  },
  plugins: [],
}
