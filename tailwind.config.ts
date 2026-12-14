import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0E2A2B',
        teal: {
          DEFAULT: '#1B4F4E',
          deep: '#0E2A2B',
        },
        sage: '#8FA9A0',
        mist: '#EAF0EC',
        pearl: '#FAF7F1',
        cream: '#F3EDE3',
        gold: '#C6A15B',
        golddark: '#A98748',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.22em',
      },
      boxShadow: {
        luxe: '0 24px 60px -18px rgba(14,42,43,.28)',
        soft: '0 10px 40px -12px rgba(14,42,43,.16)',
      },
    },
  },
  plugins: [],
} satisfies Config;
