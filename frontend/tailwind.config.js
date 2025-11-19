/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#0033A1',
        'brand-green': '#0FB37A',
        'brand-amber': '#FFB703',
        'brand-navy': '#0B1B3A',
        'brand-deep': '#09102A',
      },
      borderRadius: {
        '4xl': '2.5rem',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};

