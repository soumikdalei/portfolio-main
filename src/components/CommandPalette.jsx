import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Terminal, ArrowRight, FileText, Github, Linkedin, X, Compass, BookOpen, Layers, Activity, Palette } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { modalScaleVariant } from '../utils/motion';
import { palettes, paletteOrder } from '../theme/palettes';
import { useTheme } from '../theme/ThemeContext';

export default function CommandPalette({ isOpen, onClose, onOpenTerminal }) {
  const { setPaletteId } = useTheme();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const themeActions = paletteOrder.map((id) => ({
    id: `theme-${id}`,
    category: 'Color Studio',
    title: `Theme: ${palettes[id].name} (${palettes[id].subtitle})`,
    icon: Palette,
    paletteId: id,
  }));

  const actions = [
    { id: 'sec-hero', category: 'Navigation', title: '00 — Top / Mark-50 Hero', icon: Compass, href: '#' },
    { id: 'sec-thesis', category: 'Navigation', title: '01 — Engineering Philosophy', icon: BookOpen, href: '#thesis' },
    { id: 'sec-universe', category: 'Navigation', title: '02 — Force-Directed Topology', icon: Layers, href: '#universe' },
    { id: 'sec-sim', category: 'Navigation', title: '03 — Queuing & Latency Simulator', icon: Activity, href: '#simulator' },
    { id: 'sec-works', category: 'Navigation', title: '04 — Selected Case Studies', icon: Layers, href: '#works' },
    { id: 'sec-notes', category: 'Navigation', title: '05 — Engineering Field Notes', icon: BookOpen, href: '#notes' },
    { id: 'sec-ledger', category: 'Navigation', title: '06 — Work Experience (DDCPL) & Education', icon: FileText, href: '#ledger' },
    { id: 'sec-dossier', category: 'Navigation', title: '07 — Certifications & Resume PDF', icon: FileText, href: '#dossier' },
    { id: 'sec-contact', category: 'Navigation', title: '08 — Contact', icon: ArrowRight, href: '#contact' },
    ...themeActions,
    { id: 'act-terminal', category: 'Tools', title: 'Open Interactive Engineering CLI', icon: Terminal, action: 'terminal' },
    { id: 'act-resume', category: 'Documents', title: 'Download Resume PDF', icon: FileText, action: 'resume' },
    { id: 'act-github', category: 'Links', title: 'Open GitHub Profile', icon: Github, external: portfolioData.personal.contact.github },
    { id: 'act-linkedin', category: 'Links', title: 'Open LinkedIn Profile', icon: Linkedin, external: portfolioData.personal.contact.linkedin },
  ];

  const filtered = actions.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + (filtered.length || 1)) % (filtered.length || 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered[selectedIndex]) {
        executeAction(filtered[selectedIndex]);
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  const executeAction = (item) => {
    onClose();
    if (item.paletteId) {
      setPaletteId(item.paletteId);
    } else if (item.action === 'terminal') {
      onOpenTerminal();
    } else if (item.action === 'resume') {
      const link = document.createElement('a');
      link.href = portfolioData.personal.resume.url;
      link.download = portfolioData.personal.resume.fileName;
      link.click();
    } else if (item.external) {
      window.open(item.external, '_blank');
    } else if (item.href) {
      if (item.href === '#') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.querySelector(item.href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
          />

          <motion.div
            variants={modalScaleVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-label="Command palette"
            className="relative w-full max-w-2xl bg-nexus-surface border border-nexus-border rounded-2xl shadow-2xl overflow-hidden font-mono text-xs z-10"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-nexus-border bg-nexus-elevated">
              <Search className="w-4 h-4 text-nexus-lime shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Jump to section, switch color theme, or open CLI..."
                className="w-full bg-transparent text-sm text-nexus-white placeholder-nexus-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded text-nexus-muted hover:text-white"
                aria-label="Close command palette"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-nexus-muted">
                  No matching commands found.
                </div>
              ) : (
                filtered.map((item, index) => {
                  const Icon = item.icon;
                  const isSelected = index === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => executeAction(item)}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={`w-full text-left flex items-center justify-between px-3.5 py-2.5 rounded-xl cursor-pointer transition-colors duration-150 ${
                        isSelected
                          ? 'bg-nexus-lime text-nexus-ink font-semibold'
                          : 'text-nexus-white hover:bg-nexus-elevated'
                      }`}
                    >
                      <div className="flex items-center gap-3 truncate">
                        <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-nexus-ink' : 'text-nexus-lime'}`} />
                        <span className="truncate">{item.title}</span>
                      </div>
                      <span className={`text-[10px] uppercase tracking-wider shrink-0 ml-2 ${isSelected ? 'text-nexus-ink/75 font-bold' : 'text-nexus-muted'}`}>
                        {item.category}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2 bg-nexus-ink border-t border-nexus-border text-[10px] text-nexus-muted flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
                <span>Esc Close</span>
              </div>
              <span className="text-nexus-lime font-semibold">NEXUS INDEX</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
