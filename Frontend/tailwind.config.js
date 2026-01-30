/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./pages/**/*.html",
    "./components/**/*.html",
    "./js/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        'vault-purple': '#6D28D9', // Matches your prototype buttons 
      },
    },
  },
  plugins: [],
}