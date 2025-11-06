/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./src/**/*.{html,js}"],
  theme: {
    extend: {
      fontFamily: {
        droid: ['"Droid Sans"', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
