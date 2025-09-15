/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f4ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },
      },
      animation: {
        'spin-slow': 'spin 1s linear infinite',
      },
      width: {
        '15': '3.75rem',
      },
      height: {
        '15': '3.75rem',
      },
      borderWidth: {
        '3': '3px',
      },
    },
  },
  plugins: [],
}