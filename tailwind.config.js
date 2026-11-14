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
          carbon: '#07080B',
          surface: '#0F1116',
          elevated: '#161922',
          border: 'rgba(255, 255, 255, 0.08)',
          'border-hover': 'rgba(204, 255, 0, 0.4)',
          
          lime: '#CCFF00',
          'lime-glow': 'rgba(204, 255, 0, 0.35)',
          
          cobalt: '#0066FF',
          'cobalt-glow': 'rgba(0, 102, 255, 0.35)',
          
          paper: '#F5F2EB',
          'paper-surface': '#ECE7DD',
          'paper-text': '#111215',
          'paper-secondary': '#54524C',
          'paper-muted': '#828078',
          'paper-border': 'rgba(17, 18, 21, 0.12)',
          
          white: '#FAFAFA',
          muted: '#848690',
          graphite: '#222530'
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
        'spring-damped': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      }
    },
  },
  plugins: [],
}
