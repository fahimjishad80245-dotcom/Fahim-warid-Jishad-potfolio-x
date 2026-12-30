import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: {
          primary: '#090909',
          secondary: '#141414',
          elevated: '#1A1A1A',
        },
        gold: {
          DEFAULT: '#C6A45C',
          light: '#D6B46A',
          muted: 'rgba(198, 164, 92, 0.14)',
          border: 'rgba(198, 164, 92, 0.35)',
        },
        ink: {
          primary: '#F5F1E8',
          secondary: '#A7A39B',
          muted: '#7B7770',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', '"Times New Roman"', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.2em',
        wideLabel: '0.26em',
      },
      maxWidth: {
        editorial: '1280px',
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
