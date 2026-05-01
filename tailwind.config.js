/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        saffron: {
          50: '#fff8f0',
          100: '#ffedd5',
          200: '#ffd9a8',
          300: '#ffbe70',
          400: '#ff9933',
          500: '#ff7a00',
          600: '#e86000',
          700: '#c44b00',
          800: '#9c3d00',
          900: '#7d3200',
        },
        'india-green': {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#138808',
          600: '#0f6b06',
          700: '#0c5505',
          800: '#094004',
          900: '#062e03',
        },
        navy: {
          50: '#f0f0ff',
          100: '#e0e0ff',
          200: '#c0c0ff',
          300: '#8080ff',
          400: '#4040c0',
          500: '#000080',
          600: '#000070',
          700: '#000060',
          800: '#000050',
          900: '#000040',
        },
        chakra: {
          blue: '#0047ab',
        }
      },
      fontFamily: {
        sans: ['Poppins', 'Noto Sans Devanagari', 'sans-serif'],
        heading: ['Poppins', 'Noto Sans Devanagari', 'sans-serif'],
        devanagari: ['Noto Sans Devanagari', 'sans-serif'],
      },
      backgroundImage: {
        'tricolor-gradient': 'linear-gradient(180deg, #FF9933 0%, #FFFFFF 50%, #138808 100%)',
        'tricolor-horizontal': 'linear-gradient(90deg, #FF9933 0%, #FFFFFF 50%, #138808 100%)',
        'hero-gradient': 'linear-gradient(135deg, rgba(0,0,128,0.85) 0%, rgba(255,153,51,0.75) 50%, rgba(19,136,8,0.85) 100%)',
        'card-gradient': 'linear-gradient(135deg, #FF9933 0%, #FFFFFF 100%)',
        'saffron-gradient': 'linear-gradient(135deg, #FF9933 0%, #ff7a00 100%)',
        'green-gradient': 'linear-gradient(135deg, #138808 0%, #0c5505 100%)',
        'navy-gradient': 'linear-gradient(135deg, #000080 0%, #0047ab 100%)',
      },
      animation: {
        'slide-in': 'slideIn 0.5s ease-out',
        'fade-in': 'fadeIn 0.8s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
        'bounce-gentle': 'bounceGentle 2s ease-in-out infinite',
      },
      keyframes: {
        slideIn: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      boxShadow: {
        'saffron': '0 4px 20px rgba(255, 153, 51, 0.3)',
        'green': '0 4px 20px rgba(19, 136, 8, 0.3)',
        'navy': '0 4px 20px rgba(0, 0, 128, 0.3)',
        'tricolor': '0 8px 32px rgba(255, 153, 51, 0.2), 0 4px 16px rgba(19, 136, 8, 0.2)',
      },
    },
  },
  plugins: [],
}