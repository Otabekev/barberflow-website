/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0a0a0a',
        surface: '#111111',
        card: '#1a1a1a',
        'card-border': '#2a2a2a',
        blue: '#1E6FD9',
        'blue-light': '#3b82f6',
        'blue-dark': '#1558b0',
        danger: '#ef4444',
        gold: '#f59e0b',
        muted: '#a0a0a0',  // upgraded from #888888 — passes WCAG 4.5:1 contrast
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-6px)' },
          '20%, 40%, 60%, 80%': { transform: 'translateX(6px)' },
        },
        pulse_glow: {
          '0%, 100%': { boxShadow: '0 0 20px 4px rgba(30,111,217,0.4)' },
          '50%': { boxShadow: '0 0 40px 12px rgba(30,111,217,0.7)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        particle_rise: {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '0.8' },
          '100%': { transform: 'translateY(-120px) scale(0)', opacity: '0' },
        },
        star_twinkle: {
          '0%, 100%': { opacity: '0.2', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
      },
      animation: {
        shake: 'shake 0.8s ease-in-out',
        pulse_glow: 'pulse_glow 2s ease-in-out infinite',
        float: 'float 3s ease-in-out infinite',
        particle_rise: 'particle_rise 2s ease-out forwards',
        star_twinkle: 'star_twinkle 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
