/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        titanium: '#F2F4F8',
        midnight: '#0B111E',
        'showa-blue': '#0066FF',
        'showa-lime': '#84BD00',
        'ebt-emerald': '#0EA674',
      },
      boxShadow: {
        bento: '0 20px 50px -18px rgba(11, 17, 30, 0.14), 0 1px 2px rgba(11, 17, 30, 0.05)',
        'bento-dark': '0 24px 60px -16px rgba(0, 102, 255, 0.25)',
      },
    },
  },
  plugins: [],
};
