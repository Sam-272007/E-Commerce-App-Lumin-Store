/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        crayon: {
          red: '#FFADAD',
          peach: '#FFD6A5',
          yellow: '#FDFFB6',
          green: '#CAFFBF',
          blue: '#9BF6FF',
          lavender: '#BDB2FF',
          dark: '#333333',
          border: '#4A4A4A'
        }
      },
      fontFamily: {
        hand: ['Patrick Hand', 'Comic Sans MS', 'cursive'],
      },
      boxShadow: {
        'paper': '2px 4px 12px rgba(0, 0, 0, 0.08)',
        'paper-hover': '4px 8px 24px rgba(0, 0, 0, 0.12)',
      },
      animation: {
        'wiggle': 'wiggle 0.3s ease-in-out',
        'bounce-soft': 'bounce-soft 0.5s infinite alternate',
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
        'bounce-soft': {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-5px)' },
        }
      }
    },
  },
  plugins: [],
}
