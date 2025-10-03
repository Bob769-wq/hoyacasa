/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: {
        'media-screen-62rem': '992px',
        'media-screen-75rem': '1200px',
        'media-screen-65.5rem': '1048px',
      },
      colors: {
        'icon-list': '#333333',
        'icon-hover': '#666666',
        'nav-hover': '#fdd000',
        'crumb-text': '#999999',
        'crumb-hover': '#cccccc80',
        'crumb-bg': '#f7f7f7fa',
        golden: '#fdd000',
        'really-light-gray': '#80808099',
        'card-tag': '#c0392b',
      },
      spacing: {
        'header-height': '106px',
      },
      width: {
        1000: '62.5rem',
        400: '25rem',
        200: '12.5rem',
      },
      maxWidth: {
        1200: '75rem',
        1400: '87.5rem',
        1000: '62.5rem',
      },
      maxHeight: {},
    },
  },
  plugins: [],
};
