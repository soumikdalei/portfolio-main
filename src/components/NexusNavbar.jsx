import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Command, Menu, X, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const navItems = [
  { label: 'Thesis', href: '#thesis', num: '01' },
  { label: 'Universe', href: '#universe', num: '02' },
  { label: 'Case Studies', href: '#works', num: '03' },
  { label: 'Field Notes', href: '#notes', num: '04' },
  { label: 'Ledger', href: '#ledger', num: '05' },
  { label: 'Dossier', href: '#dossier', num: '06' },
  { label: 'Contact', href: '#contact', num: '07' },
];

export default function NexusNavbar({ onOpenPalette, onOpenTerminal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('thesis');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
      const sections = ['thesis', 'universe', 'works', 'notes', 'ledger', 'dossier', 'contact'];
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
          ? 'bg-[#101211]/90 backdrop-blur-xl border-b border-nexus-border py-3 shadow-2xl'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 flex items-center justify-between">
        
        {/* Monogram / Brand Identity */}
        <a href="#" className="flex items-center gap-3 text-nexus-white group focus:outline-none" aria-label="Project Nexus Home">
          <div className="w-8 h-8 rounded bg-nexus-surface border border-nexus-border group-hover:border-nexus-lime flex items-center justify-center transition-colors duration-200">
            <span className="w-2.5 h-2.5 bg-nexus-lime group-hover:rotate-45 transition-transform duration-300" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold tracking-technical-wide uppercase text-nexus-white flex items-center gap-2">
              PROJECT NEXUS
              <span className="text-[10px] text-nexus-lime font-normal">// 0.9</span>
            </span>
            <span className="text-[10px] tracking-wider text-nexus-muted uppercase">
              Digital Universe
            </span>
          </div>
        </a>

        {/* Desktop Direct Access Links */}
        <nav className="hidden xl:flex items-center gap-7 uppercase tracking-wider text-[11px]">
          {navItems.map((item) => {
            const isActive = activeId === item.href.substring(1);
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleScrollTo(e, item.href)}
                className={`flex items-center gap-1.5 transition-colors duration-200 relative py-1 ${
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

        {/* Tools: Command Palette Pill + Terminal Trigger + Status */}
        <div className="hidden md:flex items-center gap-3">
          
          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={onOpenPalette}
            className="flex items-center gap-2 px-3 py-1.5 bg-nexus-surface hover:bg-nexus-elevated border border-nexus-border hover:border-nexus-lime text-nexus-muted hover:text-nexus-white transition-colors duration-200 rounded"
            title="Open Command Palette (Cmd + K)"
          >
            <Command className="w-3.5 h-3.5 text-nexus-lime" />
            <span className="text-[11px]">Index</span>
            <kbd className="text-[10px] bg-nexus-ink px-1.5 py-0.5 rounded text-nexus-muted border border-nexus-border">⌘K</kbd>
          </button>

          {/* Interactive Terminal Trigger */}
          <button
            type="button"
            onClick={onOpenTerminal}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-nexus-surface hover:bg-nexus-elevated border border-nexus-border hover:border-nexus-lime text-nexus-muted hover:text-nexus-white transition-colors duration-200 rounded"
            title="Open Terminal (CLI)"
          >
            <Terminal className="w-3.5 h-3.5 text-nexus-lime" />
            <span className="text-[11px]">CLI</span>
          </button>

          {/* Quick Contact CTA */}
          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, '#contact')}
            className="flex items-center gap-1.5 px-4 py-1.5 bg-nexus-lime text-nexus-ink font-bold uppercase tracking-wider text-[11px] rounded hover:bg-white transition-colors duration-200 shadow-[0_0_15px_rgba(197,243,106,0.2)]"
          >
            <span>Dispatch</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Hamburger & Quick Palette */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            className="p-2 rounded bg-nexus-surface border border-nexus-border text-nexus-lime"
            aria-label="Search"
          >
            <Command className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded bg-nexus-surface border border-nexus-border text-white"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5 text-nexus-lime" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="xl:hidden bg-[#101211]/95 border-b border-nexus-border px-6 py-6"
          >
            <div className="space-y-3">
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
                  className="py-2.5 bg-nexus-surface border border-nexus-border text-nexus-white text-center text-xs uppercase rounded"
                >
                  &gt;_ Open CLI
                </button>
                <a
                  href="#contact"
                  onClick={(e) => handleScrollTo(e, '#contact')}
                  className="py-2.5 bg-nexus-lime text-nexus-ink font-bold text-center text-xs uppercase rounded"
                >
                  Dispatch
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
