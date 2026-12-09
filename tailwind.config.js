/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        masiNavy: '#0F2A4A',
        masiTeal: '#1F8394'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif']
      },
      boxShadow: {
        soft: '0 1px 2px rgba(15, 42, 74, 0.04), 0 4px 16px -4px rgba(15, 42, 74, 0.08)',
        lift: '0 2px 4px rgba(15, 42, 74, 0.06), 0 12px 28px -8px rgba(15, 42, 74, 0.18)'
      }
    }
  },
  plugins: []
};
