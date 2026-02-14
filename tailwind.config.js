/** @type {import('tailwindcss').Config} */
module.exports = {
  // Tell Tailwind to scan these files for class names
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      // Custom color palette for the Quiz App
      colors: {
        primary: '#0f172a',       // Deep blue/black background (Slate 900)
        accent: '#38bdf8',        // Neon blue for active elements (Sky 400)
        success: '#4ade80',       // Correct answer feedback (Green 400)
        danger: '#f87171',        // Wrong answer / Hard difficulty (Red 400)
        warning: '#facc15',       // Medium difficulty (Yellow 400)
      },
      // Custom font family
      fontFamily: {
        sans: ['Inter', 'Roboto', 'sans-serif'],
      },
      // Glassmorphism backdrop blur utility
      backdropBlur: {
        xs: '2px',
      },
      // Custom animation for question transitions
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
