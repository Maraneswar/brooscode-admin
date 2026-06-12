
32659/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        dark: {
          50: '#FFFFFF',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#cbd5e1',
          400: '#97A0AD',
          500: '#627DAA',
          600: '#475569',
          700: '#2C2B34',
          800: '#2C2B34',
          850: '#171F2B',
          900: '#111925',
          950: '#000111',
        },
        slate: {
          50: '#FFFFFF',
          100: '#F1F5F9',
          200: '#E2E6EA',
          300: '#D1D6DC',
          400: '#97A0AD',
          500: '#7E8896',
          600: '#636D7B',
          700: '#4A525E',
          800: '#2C2B34',
          850: '#171F2B',
          900: '#111925',
          950: '#000111',
        },
        blue: {
          50: '#FCF8F2',
          100: '#F8ECDA',
          200: '#F0D6AD',
          300: '#627DAA',
          400: '#F5B32E',
          500: '#C18A34',
          600: '#A57428',
          700: '#81591F',
          800: '#5D4017',
          900: '#39280E',
          950: '#211707',
        },
        purple: {
          50: '#FCF8F2',
          100: '#F8ECDA',
          200: '#F0D6AD',
          300: '#E7BD7B',
          400: '#F5B32E',
          500: '#C18A34',
          600: '#A57428',
          700: '#81591F',
          800: '#5D4017',
          900: '#39280E',
          950: '#211707',
        },
        cyan: {
          300: '#839BBE',
          400: '#627DAA',
          500: '#627DAA',
          600: '#4D6791',
        },
        brand: {
          background: '#000111',
          secondaryBackground: '#111925',
          card: '#2C2B34',
          cardDark: '#171F2B',
          primaryAccent: '#C18A34',
          gold: '#F5B32E',
          lightBlue: '#627DAA',
          textPrimary: '#FFFFFF',
          textSecondary: '#D1D6DC',
          textMuted: '#97A0AD',
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'slide-in': 'slideInLeft 0.3s ease-out forwards',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          from: { opacity: '0', transform: 'translateX(-20px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(59, 130, 246, 0.1)' },
          '50%': { boxShadow: '0 0 40px rgba(59, 130, 246, 0.2)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
