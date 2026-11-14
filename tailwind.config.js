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
        atelier: {
          ink: '#08080A',
          'ink-elevated': '#121216',
          'ink-card': '#17171D',
          'ink-border': 'rgba(255, 255, 255, 0.08)',
          'ink-border-hover': 'rgba(255, 255, 255, 0.18)',
          
          paper: '#F4F0E8',
          'paper-surface': '#EDE8DE',
          'paper-text': '#121215',
          'paper-secondary': '#5A5852',
          'paper-muted': '#8A867E',
          'paper-border': 'rgba(18, 18, 21, 0.12)',
          
          signal: '#FF4400',
          'signal-bright': '#FF5A1A',
          'signal-glow': 'rgba(255, 68, 0, 0.3)',
          
          stark: '#F7F7F8',
          muted: '#8E8E98',
          graphite: '#2C2C34'
        }
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        'display-tight': '-0.04em',
        'technical-wide': '0.14em',
      }
    },
  },
  plugins: [],
}
