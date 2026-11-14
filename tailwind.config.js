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
          carbon: '#08090C',
          surface: '#101217',
          elevated: '#171A21',
          border: 'rgba(255, 255, 255, 0.08)',
          'border-hover': 'rgba(204, 255, 0, 0.4)',
          
          lime: '#CCFF00',
          'lime-glow': 'rgba(204, 255, 0, 0.35)',
          
          cobalt: '#0066FF',
          'cobalt-glow': 'rgba(0, 102, 255, 0.35)',
          
          paper: '#F5F2EB',
          'paper-surface': '#ECE8E0',
          'paper-text': '#111215',
          'paper-secondary': '#5A5852',
          'paper-border': 'rgba(17, 18, 21, 0.12)',
          
          white: '#FAFAFA',
          muted: '#868892',
          graphite: '#252730'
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
