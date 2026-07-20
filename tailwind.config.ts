import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        bg: '#09090B',
        surface: '#18181B',
        border: '#27272A',
        text: '#FAFAFA',
        muted: '#A1A1AA',
        accent: '#3B82F6'
      },
      boxShadow: {
        surface: '0 24px 80px rgba(15, 23, 42, 0.28)'
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(circle at top left, rgba(59, 130, 246, 0.16), transparent 28%), radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.08), transparent 24%)'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};

export default config;
