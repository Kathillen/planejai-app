
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.ts',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: '#5EAC03', 
        secondary: '#2563EB',
        background: '#F8FAFC',
      },
    },
  },
  plugins: [],
};
