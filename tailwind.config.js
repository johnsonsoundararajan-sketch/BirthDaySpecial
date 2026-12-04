/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Congrats Calligraphy', 'cursive'],
        serif: ['Congrats Calligraphy', 'cursive'],
        ui: ['Congrats Calligraphy', 'cursive'],
        name: ['Congrats Calligraphy', 'cursive'],
        decorative: ['Congrats Calligraphy', 'cursive'],
        anime: ['Congrats Calligraphy', 'cursive'],
      },
      animation: {
        'bounce-slow': 'bounce 3s infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
