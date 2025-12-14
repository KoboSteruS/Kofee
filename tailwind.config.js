/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Основная палитра - черный и кофейные оттенки
        coffee: {
          50: '#faf5f0',
          100: '#f4e8d8',
          200: '#e8d0b0',
          300: '#d9b080',
          400: '#c88d56',
          500: '#b8733a',
          600: '#a85d2f',
          700: '#8b4828',
          800: '#703b26',
          900: '#5c3223',
          950: '#3d2118',
        },
        // Средневековая палитра
        parchment: '#F4E7D0',
        clay: '#B8874C',
        ink: '#3B2A1C',
        texture: '#E0C9A6',
        decorative: '#8C5D3E',
        // Бежево-коричневые градиенты
        beige: {
          50: '#FDF8F3',
          100: '#FAF5ED',
          200: '#F5E8D6',
          300: '#E8D4B8',
          400: '#D4B896',
          500: '#B8874C',
          600: '#9A6F3D',
          700: '#7A572F',
          800: '#5C4223',
          900: '#3D2C18',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        medieval: ['Cinzel', 'Playfair Display', 'serif'],
        quill: ['Dancing Script', 'Caveat', 'cursive'],
      },
      backgroundImage: {
        'gradient-beige-brown': 'linear-gradient(135deg, #F4E7D0 0%, #D4B896 50%, #8C5D3E 100%)',
        'gradient-dark-beige': 'linear-gradient(135deg, #3D2C18 0%, #5C4223 50%, #9A6F3D 100%)',
        'gradient-parchment': 'linear-gradient(135deg, #FDF8F3 0%, #F4E7D0 50%, #E0C9A6 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-in-out',
        'bounce': 'bounce 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

