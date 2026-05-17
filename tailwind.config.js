/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './hooks/**/*.{js,jsx}',
    './lib/**/*.{js,jsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#f0f4ff',
          100: '#e0eaff',
          200: '#c7d7fe',
          300: '#a5bbfd',
          400: '#8098fa',
          500: '#6272f5',
          600: '#4f52e8',
          700: '#4040cd',
          800: '#3535a6',
          900: '#302f84',
          950: '#1e1c50',
        },
        surface: {
          0:   '#ffffff',
          50:  '#f8f9fc',
          100: '#f1f3f9',
          200: '#e5e8f2',
          300: '#d0d5e8',
          400: '#a8b0cc',
          500: '#7c87aa',
          600: '#5c678a',
          700: '#444e6e',
          800: '#2e3550',
          900: '#1a2035',
          950: '#0f1420',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      boxShadow: {
        'card':    '0 1px 3px 0 rgba(15,20,40,0.06), 0 4px 16px 0 rgba(15,20,40,0.04)',
        'card-md': '0 4px 24px 0 rgba(15,20,40,0.10), 0 1px 4px 0 rgba(15,20,40,0.06)',
        'card-lg': '0 12px 40px 0 rgba(15,20,40,0.14), 0 2px 8px 0 rgba(15,20,40,0.08)',
        'glow':    '0 0 32px 0 rgba(98,114,245,0.25)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      animation: {
        'fade-in':    'fadeIn 0.4s ease forwards',
        'slide-up':   'slideUp 0.5s cubic-bezier(0.16,1,0.3,1) forwards',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'shimmer':    'shimmer 1.8s linear infinite',
        'spin-slow':  'spin 6s linear infinite',
      },
      keyframes: {
        fadeIn:  { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: 'translateY(16px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        shimmer: { from: { backgroundPosition: '-200% 0' }, to: { backgroundPosition: '200% 0' } },
      },
    },
  },
  plugins: [],
}
