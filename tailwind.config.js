import typography from '@tailwindcss/typography'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // FinTech design tokens (Whitish light mode)
        fintech: {
          light: '#F5F7FA',
          card: '#FFFFFF',
          surface: '#F1F5F9',
          emerald: '#10B981',
          indigo: '#D97706',
          cyan: '#06B6D4',
          slate: '#475569'
        },
        homeplus: {
          amber: '#D97706',
          gold: '#F59E0B',
          orange: '#EA580C',
          cream: '#FEF9EC',
          navy: '#0B1221',
          slate: '#131D33'
        },
        cream: '#F5F7FA',
        navy: '#0B1221',
        'brand-maroon': '#B45309',
        'brand-gold': 'rgba(217, 119, 6, 0.25)',
        'brand-cream': '#FEF9EC'
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Telugu"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      },
      boxShadow: {
        'glow-indigo': '0 0 25px -5px rgba(99, 102, 241, 0.25)',
        'glow-emerald': '0 0 25px -5px rgba(16, 185, 129, 0.25)',
        'glass': '0 4px 20px -2px rgba(15, 23, 42, 0.06)'
      }
    }
  },
  plugins: [typography]
}
