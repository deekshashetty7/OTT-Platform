/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cinematic: {
          dark: '#0a0a0f',
          card: '#14141f',
          border: 'rgba(255,255,255,0.08)',
          accent: '#e50914',
          muted: '#6b7280',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-overlay': 'linear-gradient(to top, rgba(10,10,15,0.95) 0%, transparent 50%, rgba(10,10,15,0.4) 100%)',
      },
      boxShadow: {
        'glow': '0 0 40px -10px rgba(229, 9, 20, 0.4)',
        'card-hover': '0 20px 40px -15px rgba(0,0,0,0.5), 0 0 30px -10px rgba(255,255,255,0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
