/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: '#08090D',
        navy: '#101522',
        violet: {
          electric: '#8B5CF6',
        },
        blue: {
          neon: '#38BDF8',
        },
        cyan: {
          glow: '#22D3EE',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(135deg, #8B5CF6 0%, #38BDF8 55%, #22D3EE 100%)',
      },
      boxShadow: {
        'glow-violet': '0 0 40px -12px rgba(139, 92, 246, 0.35)',
        'glow-blue': '0 0 40px -12px rgba(56, 189, 248, 0.32)',
        'glow-cyan': '0 0 40px -12px rgba(34, 211, 238, 0.28)',
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'float-delayed': 'floatSlow 9s ease-in-out 1.8s infinite',
        'pulse-soft': 'pulseSoft 3.5s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.65' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
