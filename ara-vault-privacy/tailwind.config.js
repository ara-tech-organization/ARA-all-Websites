/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Poppins is the single type family for the whole site (weights carry the hierarchy)
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        // ARA Vault token system
        navy: {
          950: '#0A1330',
          900: '#0B1B3F',
          800: '#122653',
          700: '#1B3468',
        },
        brand: {
          50: '#EEF3FF',
          100: '#DCE7FF',
          200: '#B4C9FF',
          300: '#88A9FF',
          400: '#5C86FA',
          500: '#3C69EF',
          600: '#2A50D8',
          700: '#213FAD',
          DEFAULT: '#2A50D8',
        },
        ink: {
          900: '#101A33',
          700: '#37426A',
          500: '#5B6790',
          400: '#8791B3',
        },
        mist: {
          50: '#F6F8FE',
          100: '#EEF2FD',
          200: '#E3E9F7',
        },
      },
      maxWidth: {
        content: '1180px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(16, 26, 51, 0.04), 0 8px 24px -12px rgba(16, 26, 51, 0.10)',
      },
    },
  },
  plugins: [],
}
