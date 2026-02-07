/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        telegram: {
          bg: '#0e1621',
          chat: '#17212b',
          header: '#1f2936',
          incoming: '#182533',
          outgoing: '#2b5278',
          accent: '#5eb5f7',
          text: '#f5f5f5',
          secondary: '#6c7883',
          input: '#242f3d',
          border: '#0e1621',
          green: '#4fae4e',
          button: '#3a3f47',
          buttonText: '#5eb5f7',
        }
      },
      fontFamily: {
        telegram: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      keyframes: {
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        typingDot: {
          '0%, 60%, 100%': { opacity: '0.3', transform: 'scale(0.8)' },
          '30%': { opacity: '1', transform: 'scale(1)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        }
      },
      animation: {
        slideUp: 'slideUp 0.3s ease-out',
        typingDot1: 'typingDot 1.4s infinite 0s',
        typingDot2: 'typingDot 1.4s infinite 0.2s',
        typingDot3: 'typingDot 1.4s infinite 0.4s',
        fadeIn: 'fadeIn 0.4s ease-out',
        pulse: 'pulse 2s infinite',
      }
    },
  },
  plugins: [],
}