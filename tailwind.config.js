/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        nexus: {
          // Dynamic CSS-variable-backed tokens supporting Tailwind alpha modifiers
          ink: 'rgb(var(--nx-ink) / <alpha-value>)',
          carbon: 'rgb(var(--nx-ink) / <alpha-value>)',
          white: 'rgb(var(--nx-white) / <alpha-value>)',
          lime: 'rgb(var(--nx-accent) / <alpha-value>)',
          graphite: 'rgb(var(--nx-graphite) / <alpha-value>)',
          cobalt: 'rgb(var(--nx-secondary) / <alpha-value>)',
          warm: 'rgb(var(--nx-warm) / <alpha-value>)',
          footer: 'rgb(var(--nx-footer) / <alpha-value>)',

          // Surface Elevations
          surface: 'rgb(var(--nx-surface) / <alpha-value>)',
          elevated: 'rgb(var(--nx-elevated) / <alpha-value>)',
          border: 'rgb(var(--nx-white) / 0.08)',
          'border-hover': 'rgb(var(--nx-accent) / 0.4)',
          muted: 'rgb(var(--nx-muted) / <alpha-value>)',

          // Warm Editorial Environments (Light Broadsheets)
          paper: 'rgb(var(--nx-paper) / <alpha-value>)',
          'paper-surface': 'rgb(var(--nx-paper-surface) / <alpha-value>)',
          'paper-text': 'rgb(var(--nx-paper-text) / <alpha-value>)',
          'paper-secondary': 'rgb(var(--nx-paper-secondary) / <alpha-value>)',
          'paper-muted': 'rgb(var(--nx-paper-muted) / <alpha-value>)',
          'paper-border': 'rgb(var(--nx-paper-text) / 0.12)',
        }
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        'display-tight': '-0.04em',
        'display-ultratight': '-0.05em',
        'technical-wide': '0.14em',
      },
      transitionTimingFunction: {
        'cinematic': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'smooth-out': 'cubic-bezier(0.22, 1, 0.36, 1)',
      }
    },
  },
  plugins: [],
}
