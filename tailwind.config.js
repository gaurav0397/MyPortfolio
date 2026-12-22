/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#050507',
        carbon: '#0C0E14',
        'carbon-elevated': '#11141D',
        cyan: {
          electric: '#00F0FF',
        },
        violet: {
          neural: '#7B61FF',
        },
        ink: '#F4F4F6',
        slateMuted: '#8A8F98',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'cyan-glow': '0 0 28px -6px rgba(0, 240, 255, 0.35)',
        'violet-glow': '0 0 32px -6px rgba(123, 97, 255, 0.42)',
      },
      animation: {
        'pulse-slow': 'pulse 3.2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        shimmer: 'shimmer 2.8s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
