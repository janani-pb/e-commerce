/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#1B6B3A', light: '#E8F5E9', dark: '#145A2E' },
        secondary: { DEFAULT: '#F57C00', light: '#FFF3E0' },
        surface: '#FFFFFF',
        background: '#F5F5F5',
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
