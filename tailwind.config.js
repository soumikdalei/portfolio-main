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
          // Foundational Master Palette
          ink: '#101211',
          carbon: '#101211',
          white: '#F0EEE7',
          lime: '#C5F36A',
          graphite: '#333735',
          cobalt: '#5678FF',
          warm: '#B8B4AA',
          
          // Surface Elevations (Dark Environments)
          surface: '#181B1A',
          elevated: '#222624',
          border: 'rgba(240, 238, 231, 0.08)',
          'border-hover': 'rgba(197, 243, 106, 0.35)',
          muted: '#8E8B82',

          // Glow Illuminations
          'lime-glow': 'rgba(197, 243, 106, 0.25)',
          'cobalt-glow': 'rgba(86, 120, 255, 0.25)',

          // Warm Editorial Environments (Light Broadsheets)
          paper: '#EAE6DF',
          'paper-surface': '#E0DBD2',
          'paper-text': '#101211',
          'paper-secondary': '#55544E',
          'paper-muted': '#828078',
          'paper-border': 'rgba(16, 18, 17, 0.12)',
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
