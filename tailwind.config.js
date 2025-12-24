/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'space-black': '#030305',
        'space-dark': '#0B0B1E',
        'neon-magenta': '#D124C5',
        'neon-purple': '#8A2BE2',
        'neon-cyan': '#00E5FF',
        'glass-white': 'rgba(255, 255, 255, 0.1)',
        'glass-border': 'rgba(255, 255, 255, 0.2)',
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        orbitron: ['Orbitron', 'sans-serif'], // For headers if needed
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to bottom, transparent, #030305)',
      },
      boxShadow: {
        'neon': '0 0 10px rgba(209, 36, 197, 0.5), 0 0 20px rgba(209, 36, 197, 0.3)',
        'neon-cyan': '0 0 10px rgba(0, 229, 255, 0.5), 0 0 20px rgba(0, 229, 255, 0.3)',
      }
    },
  },
  plugins: [],
}
