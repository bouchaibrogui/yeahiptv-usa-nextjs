import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Premium orange theme for Yeah! IPTV USA.
        ink: '#ffffff',
        card: '#ffffff',
        card2: '#fff7ed',
        brand: { DEFAULT: '#ffa51f', light: '#ffc93c', dark: '#e07b00' },
        forest: { DEFAULT: '#15803d', light: '#22c55e', dark: '#166534' },
        navy: { DEFAULT: '#0b2545', light: '#13315c', dark: '#081a33' },
        gold: { DEFAULT: '#ffa51f', light: '#ffc93c', pale: '#ffe1a1', dark: '#e07b00' },
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
