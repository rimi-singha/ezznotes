export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] },
      colors: {
        bg: '#F8FAFC', accent: '#4776E6', soft: '#A5B4FC', sun: '#FFF3C4',
        ink: '#1E293B', muted: '#94A3B8',
        night: '#14181F', panel: '#1B2029',
      },
      boxShadow: { card: '0 1px 2px rgba(30,41,59,.05), 0 4px 14px rgba(30,41,59,.05)' },
    },
  },
};
