/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#6B8261',
          DEFAULT: '#4A6741', // Muted Sage
          dark: '#354A2E',
        },
        secondary: {
          light: '#FFFFFF',
          DEFAULT: '#FAF9F6', // Warm Ivory
          dark: '#F5F2EA',    // Cream
        },
        accent: {
          light: '#F4C7BC',
          DEFAULT: '#E89F8F', // Soft Coral
          dark: '#D17C6B',
        },
        sky: {
          light: '#E1EBF0',
          DEFAULT: '#B4CED9', // Soft Sky Blue
          dark: '#8DAAB9',
        },
        brand: {
          charcoal: '#2C332B',
          muted: '#6B726A',
          border: '#E2E8E1',
        }
      },
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
        display: ['"Outfit"', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1.25rem',
        '2xl': '1.75rem',
        '3xl': '2.5rem',
        '4xl': '4rem',
      },
      boxShadow: {
        'premium': '0 10px 40px -10px rgba(45, 64, 36, 0.08)',
        'premium-hover': '0 20px 50px -12px rgba(45, 64, 36, 0.12)',
        'soft-glow': '0 0 20px rgba(74, 103, 65, 0.1)',
      }
    },
  },
  plugins: [],
}
