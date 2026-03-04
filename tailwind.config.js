/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          light: '#f5f7fb',
          dark: '#020617'
        },
        surface: {
          light: '#ffffff',
          dark: '#020617'
        },
        primary: {
          DEFAULT: '#6366f1',
          dark: '#4f46e5'
        },
        accent: {
          DEFAULT: '#10b981'
        }
      }
    }
  },
  plugins: []
};
