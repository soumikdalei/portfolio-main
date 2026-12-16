import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Check } from 'lucide-react';
import { palettes, paletteOrder } from '../theme/palettes';
import { useTheme } from '../theme/ThemeContext';

export default function ThemeSwitcher() {
  const { paletteId, palette, setPaletteId } = useTheme();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    const onOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onEsc = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onEsc);
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 px-2.5 py-1.5 bg-nexus-surface hover:bg-nexus-elevated border border-nexus-border hover:border-nexus-lime text-nexus-white transition-colors duration-200 rounded-lg font-mono text-[11px]"
        aria-label="Open UI Color Studio"
        aria-expanded={open}
        title="Switch Curated UI/UX Color Palette"
      >
        <span
          className="w-2.5 h-2.5 rounded-full border border-white/20"
          style={{ backgroundColor: palette.hex.accent }}
        />
        <span
          className="w-2.5 h-2.5 rounded-full -ml-1 border border-white/20"
          style={{ backgroundColor: palette.hex.secondary }}
        />
        <Palette className="w-3.5 h-3.5 text-nexus-muted hidden sm:inline" />
        <span className="hidden lg:inline text-nexus-warm">{palette.name.split(' ')[0]}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            className="absolute right-0 mt-2 w-72 bg-nexus-surface border border-nexus-border rounded-xl shadow-2xl p-3 space-y-2 z-50 font-mono"
          >
            <div className="flex items-center justify-between px-1 pb-1.5 border-b border-nexus-border text-[10px] uppercase tracking-wider text-nexus-muted">
              <span>Color Studio</span>
              <span className="text-nexus-lime">4 Curated Systems</span>
            </div>

            <div className="space-y-1.5">
              {paletteOrder.map((id) => {
                const p = palettes[id];
                const active = paletteId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setPaletteId(id);
                      setOpen(false);
                    }}
                    className={`w-full text-left p-2.5 rounded-lg border transition-colors flex items-center justify-between gap-3 ${
                      active
                        ? 'bg-nexus-elevated border-nexus-lime text-nexus-white'
                        : 'bg-nexus-ink/60 border-nexus-border hover:border-nexus-white/30 text-nexus-warm hover:text-nexus-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="flex items-center -space-x-1 shrink-0">
                        <span
                          className="w-4 h-4 rounded-full border border-white/20"
                          style={{ backgroundColor: p.hex.ink }}
                        />
                        <span
                          className="w-4 h-4 rounded-full border border-white/20"
                          style={{ backgroundColor: p.hex.accent }}
                        />
                        <span
                          className="w-4 h-4 rounded-full border border-white/20"
                          style={{ backgroundColor: p.hex.secondary }}
                        />
                      </div>
                      <div className="truncate">
                        <div className="text-xs font-sans font-semibold text-nexus-white truncate">
                          {p.name}
                        </div>
                        <div className="text-[10px] text-nexus-muted truncate">
                          {p.subtitle}
                        </div>
                      </div>
                    </div>

                    {active && <Check className="w-3.5 h-3.5 text-nexus-lime shrink-0" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
