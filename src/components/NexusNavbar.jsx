import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Terminal, Command, Menu, X, ArrowUpRight } from 'lucide-react';
import ThemeSwitcher from './ThemeSwitcher';

const navItems = [
  { label: 'Philosophy', href: '#thesis', num: '01' },
  { label: 'Topology', href: '#universe', num: '02' },
  { label: 'Simulator', href: '#simulator', num: '03' },
  { label: 'Work', href: '#works', num: '04' },
  { label: 'Notes', href: '#notes', num: '05' },
  { label: 'Work', href: '#ledger', num: '06' },
  { label: 'Resume', href: '#dossier', num: '07' },
  { label: 'Contact', href: '#contact', num: '08' },
];

export default function NexusNavbar({ onOpenPalette, onOpenTerminal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('');

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
      if (window.scrollY < 220) {
        setActiveId('');
        return;
      }
      const sections = ['thesis', 'universe', 'simulator', 'works', 'notes', 'ledger', 'dossier', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 font-mono text-xs ${
        scrolled
          ? 'bg-nexus-ink/90 backdrop-blur-xl border-b border-nexus-border py-3 shadow-2xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Brand Monogram */}
        <a href="#" className="flex items-center gap-3 text-nexus-white group focus:outline-none shrink-0" aria-label="Project Nexus Home">
          <div className="w-8 h-8 rounded-lg bg-nexus-surface border border-nexus-border group-hover:border-nexus-lime flex items-center justify-center transition-colors duration-200">
            <span className="w-2.5 h-2.5 bg-nexus-lime group-hover:rotate-45 transition-transform duration-300" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold tracking-technical-wide uppercase text-nexus-white text-[11px]">
              SOUMIK DALEI
            </span>
            <span className="text-[10px] tracking-wider text-nexus-muted">
              AI Solutions @ DDCPL
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden xl:flex items-center gap-5 uppercase tracking-wider text-[11px]">
          {navItems.map((item) => {
            const isActive = activeId === item.href.substring(1);
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleScrollTo(e, item.href)}
                className={`flex items-center gap-1 transition-colors duration-200 relative py-1 ${
                  isActive ? 'text-nexus-lime font-semibold' : 'text-nexus-muted hover:text-nexus-white'
                }`}
              >
                <span className="text-[9px] opacity-40">{item.num}</span>
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nexusUnderline"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-nexus-lime"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <ThemeSwitcher />

          <button
            type="button"
            onClick={onOpenPalette}
            className="flex items-center gap-2 px-3 py-1.5 bg-nexus-surface hover:bg-nexus-elevated border border-nexus-border hover:border-nexus-lime text-nexus-muted hover:text-nexus-white transition-colors duration-200 rounded-lg"
            title="Open Command Palette (Cmd + K)"
          >
            <Command className="w-3.5 h-3.5 text-nexus-lime" />
            <span className="text-[11px]">Index</span>
            <kbd className="text-[10px] bg-nexus-ink px-1.5 py-0.5 rounded text-nexus-muted border border-nexus-border">⌘K</kbd>
          </button>

          <button
            type="button"
            onClick={onOpenTerminal}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-nexus-surface hover:bg-nexus-elevated border border-nexus-border hover:border-nexus-lime text-nexus-muted hover:text-nexus-white transition-colors duration-200 rounded-lg"
            title="Open Interactive Terminal"
          >
            <Terminal className="w-3.5 h-3.5 text-nexus-lime" />
            <span className="text-[11px]">CLI</span>
          </button>

          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, '#contact')}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-nexus-lime text-nexus-ink font-bold uppercase tracking-wider text-[11px] rounded-lg hover:bg-nexus-white transition-colors duration-200"
          >
            <span>Contact</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex xl:hidden items-center gap-2">
          <div className="md:hidden">
            <ThemeSwitcher />
          </div>
          <button
            type="button"
            onClick={onOpenPalette}
            className="p-2 rounded-lg bg-nexus-surface border border-nexus-border text-nexus-lime"
            aria-label="Open command palette"
          >
            <Command className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg bg-nexus-surface border border-nexus-border text-nexus-white"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5 text-nexus-lime" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Scroll-Driven Reading Progress Bar */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-nexus-lime/85 pointer-events-none"
      />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="xl:hidden bg-nexus-ink/95 border-b border-nexus-border px-4 sm:px-6 py-5 max-h-[calc(100dvh-64px)] overflow-y-auto"
          >
            <div className="space-y-2.5">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleScrollTo(e, item.href)}
                  className="flex items-center justify-between py-2 border-b border-white/[0.04] text-nexus-muted hover:text-nexus-lime uppercase tracking-wider"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-nexus-lime text-xs">{item.num}</span>
                    <span>{item.label}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 opacity-40" />
                </a>
              ))}
              <div className="pt-3 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenTerminal();
                  }}
                  className="py-2.5 bg-nexus-surface border border-nexus-border text-nexus-white text-center text-xs uppercase rounded-lg"
                >
                  &gt;_ Open CLI
                </button>
                <a
                  href="#contact"
                  onClick={(e) => handleScrollTo(e, '#contact')}
                  className="py-2.5 bg-nexus-lime text-nexus-ink font-bold text-center text-xs uppercase rounded-lg"
                >
                  Contact
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
