/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        warm: {
          50: '#FDFBF7',
          100: '#F8F5EE',
          200: '#EFEAE1',
          300: '#DFD7C6',
          400: '#C5B79F',
          500: '#A39276',
          600: '#7E6F58',
          700: '#5C503E',
          800: '#3D3429',
          900: '#231D16',
        },
        charcoal: {
          50: '#F6F6F6',
          100: '#E7E7E7',
          200: '#D1D1D1',
          300: '#B0B0B0',
          400: '#888888',
          500: '#6D6D6D',
          600: '#5D5D5D',
          700: '#4F4F4F',
          800: '#292524',
          900: '#1C1917',
          950: '#0C0A09',
        },
        severity: {
          critical: {
            DEFAULT: '#EF4444',
            bg: '#FEF2F2',
            text: '#991B1B',
            border: '#FCA5A5',
          },
          high: {
            DEFAULT: '#F59E0B',
            bg: '#FFFBEB',
            text: '#92400E',
            border: '#FDE68A',
          },
          moderate: {
            DEFAULT: '#EAB308',
            bg: '#FEFCE8',
            text: '#854D0E',
            border: '#FEF08A',
          },
          normal: {
            DEFAULT: '#10B981',
            bg: '#ECFDF5',
            text: '#065F46',
            border: '#6EE7B7',
          },
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'soft-sm': '0 2px 8px -2px rgba(28, 25, 23, 0.04)',
        'soft-md': '0 4px 16px -4px rgba(28, 25, 23, 0.06)',
        'soft-lg': '0 8px 30px -6px rgba(28, 25, 23, 0.08)',
        'panic': '0 0 40px -10px rgba(239, 68, 68, 0.15)',
      },
    },
  },
  plugins: [],
};
