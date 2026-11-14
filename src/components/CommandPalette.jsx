import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Terminal, ArrowRight, FileText, Github, Linkedin, ExternalLink, X, Compass, BookOpen, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { modalScaleVariant } from '../utils/motion';

export default function CommandPalette({ isOpen, onClose, onOpenTerminal }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const actions = [
    { id: 'sec-hero', category: 'Navigation', title: '00 // Ascend to Hero Opening', icon: Compass, href: '#' },
    { id: 'sec-thesis', category: 'Navigation', title: '01 // Editorial Thesis & Philosophy', icon: BookOpen, href: '#thesis' },
    { id: 'sec-universe', category: 'Navigation', title: '02 // Interactive Engineering Universe', icon: Layers, href: '#universe' },
    { id: 'sec-works', category: 'Navigation', title: '03 // Selected Case Studies', icon: Layers, href: '#works' },
    { id: 'sec-notes', category: 'Navigation', title: '04 // Field Notes & Engineering Journal', icon: BookOpen, href: '#notes' },
    { id: 'sec-ledger', category: 'Navigation', title: '05 // Chronological Ledger (Experience & Academics)', icon: FileText, href: '#ledger' },
    { id: 'sec-dossier', category: 'Navigation', title: '06 // Verified Dossier & PDF Download', icon: FileText, href: '#dossier' },
    { id: 'sec-contact', category: 'Navigation', title: '07 // Transmission Chamber (Contact)', icon: ArrowRight, href: '#contact' },
    { id: 'act-terminal', category: 'System Tools', title: 'Open Interactive CLI Terminal', icon: Terminal, action: 'terminal' },
    { id: 'act-resume', category: 'Documents', title: 'Download Official Résumé Dossier (PDF)', icon: FileText, action: 'resume' },
    { id: 'act-github', category: 'External Links', title: 'Visit GitHub Codebase', icon: Github, external: portfolioData.personal.contact.github },
    { id: 'act-linkedin', category: 'External Links', title: 'Visit LinkedIn Profile', icon: Linkedin, external: portfolioData.personal.contact.linkedin },
  ];

  const filtered = actions.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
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
    if (item.action === 'terminal') {
      onOpenTerminal();
    } else if (item.action === 'resume') {
      const link = document.createElement('a');
      link.href = portfolioData.personal.resume.url;
      link.download = portfolioData.personal.resume.fileName;
      link.click();
    } else if (item.external) {
      window.open(item.external, '_blank');
    } else if (item.href) {
      const el = document.querySelector(item.href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 sm:px-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Palette Dialog */}
          <motion.div
            variants={modalScaleVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative w-full max-w-2xl bg-nexus-surface border border-nexus-border rounded-2xl shadow-2xl overflow-hidden font-mono text-xs z-10"
          >
            {/* Input Bar */}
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
                placeholder="Search commands, sections, or actions... (Esc to exit)"
                className="w-full bg-transparent text-sm text-nexus-white placeholder-nexus-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded text-nexus-muted hover:text-white"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* List */}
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
                    <div
                      key={item.id}
                      onClick={() => executeAction(item)}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl cursor-pointer transition-colors duration-150 ${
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
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-2 bg-nexus-ink border-t border-nexus-border text-[10px] text-nexus-muted flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
                <span>Esc Close</span>
              </div>
              <span className="text-nexus-lime font-bold">PROJECT NEXUS // COMMAND MESH</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
