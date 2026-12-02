// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mono: {
          primary: '#E2E2E2',
          secondary: '#A3A3A3',
          accent: '#404040',
          background: '#0A0A0A',
          surface: '#121212',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'monospace'],
      },
      // Layered shadows: each layer has a larger blur and lower opacity, so no edge is visible.
      boxShadow: {
        soft: '0 1px 2px rgba(0,0,0,0.12), 0 6px 16px rgba(0,0,0,0.14), 0 16px 40px rgba(0,0,0,0.16)',
        'soft-up': '0 -1px 2px rgba(0,0,0,0.1), 0 -8px 20px rgba(0,0,0,0.12), 0 -24px 56px rgba(0,0,0,0.14)',
        'soft-lg': '0 2px 4px rgba(0,0,0,0.15), 0 12px 32px rgba(0,0,0,0.2), 0 32px 80px rgba(0,0,0,0.25)',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 120s linear infinite',
      },
    },
  },
  plugins: [],
}
