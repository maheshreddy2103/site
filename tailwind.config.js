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
          light: '#F4F7F7',
          card: '#FFFFFF',
          surface: '#EDF3F3',
          emerald: '#059669',
          indigo: '#0F766E',
          cyan: '#0891B2',
          slate: '#475569'
        },
        homeplus: {
          amber: '#D49A2A',
          gold: '#EAB308',
          orange: '#0F766E',
          cream: '#F0F9F8',
          navy: '#0B2B2E',
          slate: '#133C40'
        },
        cream: '#F4F7F7',
        navy: '#0B2B2E',
        'brand-maroon': '#0F766E',
        'brand-gold': 'rgba(212, 154, 42, 0.25)',
        'brand-cream': '#F0F9F8'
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
