/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FAF8F5',
          100: '#F5F2EC',
          200: '#EFECE6',
          300: '#E5DFC5',
          input: '#F2ECE4',
        },
        earth: {
          DEFAULT: '#85664B',
          light: '#9C7A5B',
          dark: '#6E5038',
          deep: '#4E3827',
          text: '#2E251E',
          muted: '#635347',
        },
      },
      fontFamily: {
        script: ['"Alex Brush"', '"Great Vibes"', 'cursive'],
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'soft-card': '0 8px 30px rgba(133, 102, 75, 0.08)',
        'bubble': '0 4px 15px rgba(110, 80, 56, 0.12)',
      },
    },
  },
  plugins: [],
};
