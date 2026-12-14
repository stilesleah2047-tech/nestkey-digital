// Tailwind supplies the base reset (preflight). Site styles live in app/globals.css.
export default {
  content: {
    relative: true,
    files: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  },
  theme: {
    extend: {
      colors: { navy: '#122538', teal: '#0C776C', jade: '#168C80', aqua: '#E6EEE8', warm: '#F5F1E8' },
    },
  },
  plugins: [],
};
