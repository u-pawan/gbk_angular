/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        'paper-bg': '#fdfbf7',
        'brand-orange': '#ff7e5f',
        'brand-blue': '#8fd3f4',
        'brand-teal': '#00b09b',
        'text-gray': '#4a5568',
      },
      fontFamily: {
        'handwritten': ['"Patrick Hand"', 'cursive'],
        'body': ['Quicksand', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'sway': 'sway 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-15px) rotate(2deg)' },
          '100%': { transform: 'translateY(0px) rotate(0deg)' },
        },
        sway: {
          '0%': { transform: 'rotate(-5deg)' },
          '50%': { transform: 'rotate(5deg)' },
          '100%': { transform: 'rotate(-5deg)' },
        },
      },
    },
  },
  plugins: [],
}
