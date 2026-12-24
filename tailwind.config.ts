import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  content: [],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#000000',
          900: '#181818',
          800: '#222222',
          700: '#1c2740',
          600: '#2b3a5a',
        },
        brand: {
          50: '#eef6ff',
          100: '#dcebff',
          400: '#4aa3ff',
          500: '#006ce1',
          600: '#006ce1',
          700: '#0056b8',
        },
        accent: {
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
        },
      },
      fontFamily: {
        sans: ['Figtree', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(11,18,32,.06), 0 8px 24px rgba(11,18,32,.06)',
        pop: '0 12px 40px rgba(11,18,32,.18)',
      },
    },
  },
}
