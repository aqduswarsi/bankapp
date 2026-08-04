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
        display: ['Outfit', 'sans-serif'],
      },
      colors: {
        navy: {
          950: '#04080f',
          900: '#06090f',
          800: '#070d1a',
          700: '#0a1221',
          600: '#0d1a30',
          500: '#112240',
          400: '#1a3560',
        },
        brand: {
          900: '#0d47a1',
          800: '#1565c0',
          700: '#1976d2',
          600: '#2196f3',
          500: '#42a5f5',
          400: '#90caf9',
          300: '#2979ff',
          200: '#448aff',
        },
        surface: {
          DEFAULT: '#0b1424',
          card: '#0e1c32',
          card2: '#122040',
        },
        success: '#00e5a0',
        danger: '#ff4c6a',
        warn: '#ffb74d',
      },
      borderColor: {
        DEFAULT: 'rgba(33,150,243,0.18)',
        subtle: 'rgba(33,150,243,0.10)',
      },
      backgroundImage: {
        'gradient-main': 'linear-gradient(135deg,#0d47a1,#1565c0 50%,#1976d2)',
        'gradient-card': 'linear-gradient(160deg,#0e1c32,#112240)',
        'gradient-brand': 'linear-gradient(135deg,#1565c0,#2979ff)',
        'gradient-hero': 'linear-gradient(160deg,#04080f 0%,#0d1a30 60%,#04080f 100%)',
      },
      boxShadow: {
        'blue': '0 6px 30px rgba(21,101,192,0.35)',
        'glow': '0 0 40px rgba(41,121,255,0.18)',
        'card': '0 4px 24px rgba(0,0,0,0.55)',
      },
      animation: {
        'float': 'float 3.5s ease-in-out infinite',
        'glow': 'glowPulse 2.5s ease-in-out infinite',
        'fade-up': 'fadeUp 0.5s ease forwards',
        'spin-slow': 'spin 1s linear infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glowPulse: {
          '0%,100%': { boxShadow: '0 0 20px rgba(41,121,255,0.25)' },
          '50%': { boxShadow: '0 0 45px rgba(41,121,255,0.55)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(18px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
