/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        slate: {
          50: '#faf9fc', 100: '#f1eef7', 200: '#e3deed',
          300: '#c9c2d6', 400: '#a39aB4', 500: '#82788f',
          600: '#61576f', 700: '#393044', 800: '#251f31',
          900: '#161221', 950: '#0b0813',
        },
        brand: {
          50:  '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#E8522D',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
          950: '#431407',
        },
        surface: {
          DEFAULT: '#0b0813',
          base: '#0b0813',
          card: '#14101e',
          elevated: '#1c1628',
          border: '#352b43',
        },
      },
      fontFamily: {
        sans: [
          'Outfit',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 1px 2px 0 rgba(0, 0, 0, 0.4), 0 4px 12px rgba(0, 0, 0, 0.3)',
        glow: '0 0 60px -12px rgba(249, 115, 22, 0.45)',
        'glow-sm': '0 0 30px -8px rgba(249, 115, 22, 0.35)',
        'glow-lg': '0 0 100px -20px rgba(249, 115, 22, 0.5)',
      },
      backgroundImage: {
        'hero-glow':
          'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(249, 115, 22, 0.25), transparent)',
        'card-gradient':
          'linear-gradient(180deg, rgba(249, 115, 22, 0.12) 0%, rgba(18, 18, 18, 0) 100%)',
      },
    },
  },
  plugins: [],
};
