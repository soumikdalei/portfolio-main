import React, { createContext, useContext, useEffect, useState } from 'react';
import { palettes } from './palettes';

const ThemeContext = createContext({
  paletteId: 'solaris',
  palette: palettes.solaris,
  setPaletteId: () => {},
});

export function ThemeProvider({ children }) {
  const [paletteId, setPaletteId] = useState(() => {
    try {
      const saved = localStorage.getItem('nexus-palette');
      return saved && palettes[saved] ? saved : 'solaris';
    } catch {
      return 'solaris';
    }
  });

  const palette = palettes[paletteId] || palettes.solaris;

  useEffect(() => {
    const root = document.documentElement;
    const { rgb, hex } = palette;

    // Set RGB channels for Tailwind opacity modifiers (e.g. bg-nexus-lime/15)
    root.style.setProperty('--nx-ink', rgb.ink);
    root.style.setProperty('--nx-surface', rgb.surface);
    root.style.setProperty('--nx-elevated', rgb.elevated);
    root.style.setProperty('--nx-white', rgb.white);
    root.style.setProperty('--nx-warm', rgb.warm);
    root.style.setProperty('--nx-muted', rgb.muted);
    root.style.setProperty('--nx-graphite', rgb.graphite);
    root.style.setProperty('--nx-accent', rgb.accent);
    root.style.setProperty('--nx-secondary', rgb.secondary);
    root.style.setProperty('--nx-paper', rgb.paper);
    root.style.setProperty('--nx-paper-surface', rgb.paperSurface);
    root.style.setProperty('--nx-paper-text', rgb.paperText);
    root.style.setProperty('--nx-paper-secondary', rgb.paperSecondary);
    root.style.setProperty('--nx-paper-muted', rgb.paperMuted);
    root.style.setProperty('--nx-footer', rgb.footer);

    // Set exact hex variables for Canvas / CSS shadows / Scrollbars
    root.style.setProperty('--hex-ink', hex.ink);
    root.style.setProperty('--hex-surface', hex.surface);
    root.style.setProperty('--hex-elevated', hex.elevated);
    root.style.setProperty('--hex-white', hex.white);
    root.style.setProperty('--hex-warm', hex.warm);
    root.style.setProperty('--hex-muted', hex.muted);
    root.style.setProperty('--hex-graphite', hex.graphite);
    root.style.setProperty('--hex-accent', hex.accent);
    root.style.setProperty('--hex-secondary', hex.secondary);
    root.style.setProperty('--hex-paper', hex.paper);
    root.style.setProperty('--hex-footer', hex.footer);

    // Update theme-color meta tag
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', hex.ink);

    try {
      localStorage.setItem('nexus-palette', paletteId);
    } catch {
      // ignore storage errors
    }
  }, [palette, paletteId]);

  return (
    <ThemeContext.Provider value={{ paletteId, palette, setPaletteId }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
