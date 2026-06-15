/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        podium: ['"FSP DEMO - PODIUM Sharp 4.11"', 'sans-serif'],
        inter: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          DEFAULT: '#0c0c0c',
          soft: '#141414',
          muted: '#1a1a1a',
        },
        cream: {
          DEFAULT: '#f7f6f3',
          dark: '#eeede9',
        },
      },
      boxShadow: {
        soft: '0 2px 40px -12px rgba(0,0,0,0.12)',
        card: '0 4px 24px -4px rgba(0,0,0,0.08)',
        elevated: '0 24px 64px -24px rgba(0,0,0,0.18)',
      },
      letterSpacing: {
        label: '0.22em',
      },
    },
  },
  plugins: [],
}
