/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        bg: '#F8F9FC',
        surface: '#FFFFFF',
        primary: '#1E293B',
        accent: '#6366F1',
        'text-main': '#0F172A',
        'text-secondary': '#64748B',
        border: '#E2E8F0',
        'score-critical': '#EF4444',
        'score-developing': '#F97316',
        'score-functional': '#EAB308',
        'score-solid': '#14B8A6',
        'score-excellent': '#22C55E',
      },
    },
  },
  plugins: [],
}

