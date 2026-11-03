module.exports = {
  content: ['./index.html', './cs/index.html'],
  theme: {
    extend: {
      colors: {
        mist: '#eef4f3',
        paper: '#fcfefd',
        ink: '#0f1d2b',
        muted: '#566776',
        line: '#d8e4e4',
        teal: {
          50: '#e5f6f1',
          100: '#c4eadf',
          500: '#0e9775',
          600: '#0b7f63',
          700: '#08654f'
        },
        amber: {
          50: '#fdf5e3',
          200: '#f3dca6',
          800: '#7a5410'
        }
      },
      fontFamily: {
        display: ['Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif']
      },
      boxShadow: {
        soft: '0 24px 60px -24px rgba(15, 45, 55, 0.28)',
        card: '0 1px 2px rgba(15, 45, 55, 0.06), 0 10px 30px -18px rgba(15, 45, 55, 0.25)'
      }
    }
  },
  plugins: []
};
