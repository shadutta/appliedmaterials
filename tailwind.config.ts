import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: 'rgb(var(--ink) / <alpha-value>)',
        panel: 'rgb(var(--panel) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        blue: {
          500: 'rgb(var(--blue-500) / <alpha-value>)',
          600: 'rgb(var(--blue-600) / <alpha-value>)',
          700: 'rgb(var(--blue-700) / <alpha-value>)'
        }
      },
      boxShadow: {
        glass: '0 10px 30px rgba(2, 10, 30, .08), inset 0 1px 0 rgba(255,255,255,.35)'
      },
      borderRadius: {
        xl2: '1.25rem'
      },
      backgroundImage: {
        'grid-faint':
          'linear-gradient(to right, rgba(30, 64, 175, .08) 1px, transparent 1px), linear-gradient(to bottom, rgba(30, 64, 175, .08) 1px, transparent 1px)',
        'radial-glow':
          'radial-gradient(600px circle at var(--mx, 50%) var(--my, 50%), rgba(59,130,246,.18), transparent 40%)'
      }
    }
  },
  plugins: []
} satisfies Config;
