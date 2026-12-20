/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/index.html', './app/src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF8F4',
        beige: '#EFE6DA',
        ink: '#0C0A09',
        cocoa: {
          50: '#F8F2EC',
          100: '#EFE2D6',
          200: '#DDC6B3',
          300: '#C5A48B',
          400: '#A67C60',
          500: '#895E45',
          600: '#6C4A36',
          700: '#53382A',
          800: '#3E2723',
          900: '#291A12',
          950: '#160E09',
        },
        wa: '#25D366',
        'wa-dark': '#1EBE5B',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(28,25,23,.04), 0 14px 40px -16px rgba(28,25,23,.22)',
        card: '0 24px 60px -24px rgba(23,14,9,.5)',
        float: '0 30px 70px -30px rgba(23,14,9,.55)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        ripple: {
          '0%': { transform: 'scale(.6)', opacity: '.55' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        'fade-up': 'fade-up .6s cubic-bezier(.16,1,.3,1) both',
        ripple: 'ripple 2.4s ease-out infinite',
      },
    },
  },
  plugins: [],
}
