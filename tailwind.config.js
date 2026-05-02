/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        surface: '#f9f9f7',
        'surface-low': '#f4f4f2',
        'surface-high': '#e8e8e6',
        'surface-container': '#eeeeec',
        paper: '#ffffff',
        ink: '#1a1c1b',
        charcoal: '#1a1c1b',
        muted: '#717974',
        outline: '#717974',
        sage: '#416354',
        'sage-soft': '#c5ebd8',
        slate: '#4a626d',
        skysoft: '#e8f3f8',
        taupe: '#625b4f',
      },
      boxShadow: {
        ambient: '0 18px 48px rgba(67, 101, 87, 0.09)',
        soft: '0 10px 28px rgba(67, 101, 87, 0.08)',
      },
    },
  },
  plugins: [],
};
