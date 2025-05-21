// tailwind.config.js
import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class', 
  theme: {
    extend: {
      colors: {
        clrPrimary: '#6EA820', 
      },
    },
  },
  plugins: [daisyui], 
};
