import type { Config } from 'tailwindcss';

// Legal-pad ramp: warm ink on yellow paper. 950 is the ink, 100 the dark-mode text.
const neutral = () => ({
  50: '#FBF6D2',
  100: '#F0ECD8',
  200: '#E3D99A',
  300: '#CFC58A',
  400: '#A8A38A',
  500: '#66613F',
  600: '#5B5638',
  700: '#3A3722',
  800: '#25231A',
  900: '#1B1A14',
  950: '#15130C',
});

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Legal pad: warm neutral ramp for every former hue. `white` is the lighter
        // inset sheet (#FBF6D2). Former violet usage (counterarguments) maps to the
        // objection-stamp blue. `margin` red is the 2px rule only.
        white: '#FBF6D2',
        pad: '#F4EBB0',
        ink: '#15130C',
        margin: { DEFAULT: '#C0392B', text: '#BC382A', dark: '#E0584A' },
        stamp: '#1F3F8A',
        slate: neutral(),
        gray: neutral(),
        teal: neutral(),
        cyan: neutral(),
        purple: neutral(),
        pink: neutral(),
        indigo: neutral(),
        amber: neutral(),
        violet: {
          950: '#0E1D45',
          900: '#14295F',
          800: '#1A3475',
          700: '#1F3F8A',
          600: '#1F3F8A',
          500: '#2A4FA3',
          400: '#6F8FD6',
          300: '#A9BDEA',
          200: '#CBD7F3',
          100: '#E3EAF8',
          50: '#EEF1F8',
        },
        success: {
          500: '#10B981',
        },
        crimson: {
          500: '#EF4444',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'slide-in-up': 'slideInUp 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
        'count-up': 'countUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        shimmer: 'shimmer 2s linear infinite',
        typing: 'typing 1.4s ease-in-out infinite',
      },
      keyframes: {
        slideInUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        countUp: {
          from: { opacity: '0', transform: 'scale(0.8)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          from: { backgroundPosition: '-1000px 0' },
          to: { backgroundPosition: '1000px 0' },
        },
        typing: {
          '0%, 60%, 100%': { opacity: '0.3' },
          '30%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
