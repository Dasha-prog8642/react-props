/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          black: '#0b0c10',
          dark: '#1f2833',
          neonCyan: '#66fcf1',
          neonBlue: '#45a29e',
          neonPink: '#ff007f'
        }
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        rajdhani: ['Rajdhani', 'sans-serif'],
      },
      boxShadow: {
        'cyber-cyan': '0 0 10px #66fcf1, 0 0 20px #66fcf1',
        'cyber-pink': '0 0 10px #ff007f, 0 0 20px #ff007f',
      }
    },
  },
  plugins: [],
};
