/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          100: '#1a1a1a',
          200: '#2d2d2d',
          300: '#404040',
          400: '#525252',
          500: '#737373',
        },
        accent: {
          100: '#3b82f6',
          200: '#1d4ed8',
          300: '#1e40af',
        },
        neon: {
          100: '#00ffff',
          200: '#ff00ff',
          300: '#ffff00',
          cyan: '#00ffff',
          purple: '#9d4edd',
          green: '#39ff14',
          pink: '#ff073a',
          orange: '#ff9500',
        },
        matrix: {
          green: '#0f3d0f',
        },
        neural: {
          blue: '#1e3a8a',
        }
      },
      fontFamily: {
        'mono': ['Share Tech Mono', 'JetBrains Mono', 'Fira Code', 'monospace'],
        'orbitron': ['Orbitron', 'monospace'],
        'audiowide': ['Audiowide', 'cursive'],
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 3s ease-in-out infinite',
        'matrix-fall': 'matrix-fall linear infinite',
        'neural-pulse': 'neural-pulse 3s ease-in-out infinite',
        'data-corruption': 'data-corruption 2s linear infinite',
        'holo-shine': 'holo-shine 3s linear infinite',
        'cursor-blink': 'cursor-blink 1s infinite',
        'particle-drift': 'particle-drift 8s linear infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #00ffff, 0 0 10px #00ffff, 0 0 15px #00ffff' },
          '100%': { boxShadow: '0 0 10px #00ffff, 0 0 20px #00ffff, 0 0 30px #00ffff' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        'matrix-fall': {
          '0%': { top: '-100px', opacity: '1' },
          '80%': { opacity: '1' },
          '100%': { top: '100vh', opacity: '0' }
        },
        'neural-pulse': {
          '0%, 100%': { opacity: '0.3', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.5)' }
        },
        'data-corruption': {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' }
        },
        'holo-shine': {
          '0%': { transform: 'translateX(-100%) translateY(-100%) rotate(45deg)' },
          '100%': { transform: 'translateX(100%) translateY(100%) rotate(45deg)' }
        },
        'cursor-blink': {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0' }
        },
        'particle-drift': {
          '0%': { transform: 'translate(0, 0) scale(0)', opacity: '0' },
          '10%': { opacity: '1', transform: 'scale(1)' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translate(var(--dx), var(--dy)) scale(0)', opacity: '0' }
        }
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}
