/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        joti: ['"Joti One"', 'cursive'],
        josefin: ['"Josefin Sans"', 'sans-serif'], 
      },
    },
  },
  plugins: [],
}

