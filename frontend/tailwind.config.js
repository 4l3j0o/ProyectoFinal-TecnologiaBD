export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {

        gold: {
          400: '#F5C842',
          500: '#E8A000',
          600: '#C07800',
          700: '#8C5500',
        },

        bolivia: {
          red:    '#D52B1E',
          yellow: '#F9C900',
          green:  '#007A33',
          orange: '#E8650A',
          brown:  '#5C2D0A',
        },
        dark: {
          900: '#0D0500',
          800: '#180800',
          700: '#221000',
          600: '#2E1800',
          500: '#3A2000',
        }
      },
      fontFamily: {
        serif:  ['Playfair Display', 'Georgia', 'serif'],
        sans:   ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        andean: ['Cinzel', 'Playfair Display', 'serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer':    'shimmer 2s linear infinite',
        'float':      'float 4s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
