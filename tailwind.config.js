/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#04060d',
        cosmic: {
          bg: '#04060d',
          surface: 'rgba(13, 17, 30, 0.56)',
          cyan: '#38bdf8',
          violet: '#a855f7',
          indigo: '#6366f1',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.045em',
        tighter: '-0.03em',
      },
    },
  },
  plugins: [],
};
