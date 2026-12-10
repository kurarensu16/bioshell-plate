/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          light: '#FDFAF3',
          DEFAULT: '#F7F2E9',
          warm: '#F4EDE4',
        },
        olive: {
          DEFAULT: '#44543F',
          dark: '#354331',
          muted: '#5D6858',
        },
        sage: {
          DEFAULT: '#6E7C58',
          mid: '#9AA88E',
          soft: '#C9D3BF',
          mist: '#E1E7DA',
        },
        shell: {
          DEFAULT: '#D7C8B5',
          light: '#EAE2D6',
        },
        rule: '#DDD5C7',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.18em',
      },
    },
  },
  plugins: [],
};
