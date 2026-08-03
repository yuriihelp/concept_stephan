/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        night: {
          50: '#eef0fb',
          100: '#d6d9f2',
          200: '#a9afe2',
          300: '#7d84cf',
          400: '#565db3',
          500: '#373d8c',
          600: '#282c6b',
          700: '#1e1e52',
          800: '#151a3d',
          900: '#0d102b',
          950: '#080a1c',
        },
        gold: {
          50: '#fff8ec',
          100: '#fdecc8',
          200: '#fbd98f',
          300: '#f9c25c',
          400: '#f7c56a',
          500: '#f2a83c',
          600: '#e87842',
          700: '#c85a2e',
          800: '#9c4324',
          900: '#7a3620',
        },
        sprout: {
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
        },
        ember: {
          400: '#fb7185',
          500: '#f43f5e',
        },
      },
      fontFamily: {
        display: ['"Baloo 2"', 'cursive'],
        body: ['Nunito', 'sans-serif'],
      },
      borderRadius: {
        xl: '16px',
        '2xl': '24px',
        '3xl': '32px',
      },
      boxShadow: {
        glow: '0 0 24px rgba(247, 197, 106, 0.35)',
        card: '0 8px 24px rgba(13, 16, 43, 0.12)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 1.8s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.25s ease-out',
        'pop': 'pop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'confetti': 'confetti 0.9s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 6px rgba(247, 197, 106, 0.35)' },
          '100%': { boxShadow: '0 0 22px rgba(247, 197, 106, 0.65)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        pop: {
          '0%': { transform: 'scale(0.7)', opacity: '0' },
          '60%': { transform: 'scale(1.08)', opacity: '1' },
          '100%': { transform: 'scale(1)' },
        },
        confetti: {
          '0%': { transform: 'translateY(0) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(-40px) rotate(200deg)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
