/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        teal: {
          50: '#effdfb',
          100: '#c9f7f1',
          200: '#99efe3',
          300: '#5fdcd0',
          400: '#34c2b8',
          500: '#1ba89f',
          600: '#128a83',
          700: '#136e6a',
          800: '#155754',
          900: '#164846',
          950: '#08292a',
        },
        blue: {
          50: '#eef7ff',
          100: '#d9edff',
          200: '#bce0ff',
          300: '#8ecdff',
          400: '#59b0ff',
          500: '#3392ff',
          600: '#1d72f5',
          700: '#165ae0',
          800: '#1849b5',
          900: '#19408f',
          950: '#142856',
        },
        soft: {
          green: '#d1fae5',
          purple: '#ede9fe',
          yellow: '#fef3c7',
        },
      },
      boxShadow: {
        soft: '0 2px 8px -2px rgba(15, 42, 58, 0.08), 0 8px 24px -8px rgba(15, 42, 58, 0.06)',
        card: '0 1px 3px rgba(15, 42, 58, 0.06), 0 6px 16px -4px rgba(15, 42, 58, 0.08)',
        glow: '0 0 0 4px rgba(27, 168, 159, 0.12)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.95)', opacity: '0.7' },
          '70%': { transform: 'scale(1.3)', opacity: '0' },
          '100%': { transform: 'scale(1.3)', opacity: '0' },
        },
        'dash': {
          '0%': { strokeDashoffset: '100' },
          '100%': { strokeDashoffset: '0' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.4s ease-out',
        'scale-in': 'scale-in 0.25s ease-out',
        'slide-up': 'slide-up 0.5s ease-out',
        'pulse-ring': 'pulse-ring 2s ease-out infinite',
        'dash': 'dash 1.2s ease-out forwards',
        'float': 'float 4s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
    },
  },
  plugins: [],
};
