import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X, Terminal, Radio } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const navLinks = [
  { label: 'Thesis', href: '#thesis', num: '01' },
  { label: 'Topology', href: '#topology', num: '02' },
  { label: 'Works', href: '#works', num: '03' },
  { label: 'Ledger', href: '#ledger', num: '04' },
  { label: 'Dossier', href: '#dossier', num: '05' },
  { label: 'Contact', href: '#contact', num: '06' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('thesis');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['thesis', 'topology', 'works', 'ledger', 'dossier', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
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
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-mono ${
        scrolled
          ? 'bg-[#08080A]/90 backdrop-blur-xl border-b border-atelier-ink-border py-3'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 flex items-center justify-between">
        
        {/* Brand Signifier */}
        <a
          href="#"
          className="group flex items-center gap-3 text-atelier-stark focus:outline-none"
          aria-label="Systems Atelier Home"
        >
          <div className="w-8 h-8 rounded bg-atelier-ink-card border border-atelier-ink-border flex items-center justify-center transition-all duration-200 group-hover:border-atelier-signal">
            <span className="w-2.5 h-2.5 bg-atelier-signal transition-transform duration-200 group-hover:scale-125" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold tracking-technical-wide uppercase text-atelier-stark flex items-center gap-2">
              SYSTEMS ATELIER
              <span className="text-[10px] text-atelier-signal font-normal">// 0.9</span>
            </span>
            <span className="text-[10px] tracking-wider text-atelier-muted uppercase">
              Engineering Identity
            </span>
          </div>
        </a>

        {/* Desktop Navigation Items */}
        <nav className="hidden lg:flex items-center gap-8 text-xs tracking-wider uppercase">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className={`group flex items-center gap-1.5 transition-colors py-1 relative ${
                  isActive ? 'text-atelier-signal font-medium' : 'text-atelier-muted hover:text-atelier-stark'
                }`}
              >
                <span className="text-[10px] opacity-50 group-hover:text-atelier-signal transition-colors">
                  {link.num}
                </span>
                <span>{link.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeUnderline"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-atelier-signal"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Telemetry Indicator & Action */}
        <div className="hidden md:flex items-center gap-5 text-xs">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-atelier-ink-elevated border border-atelier-ink-border text-[11px] text-atelier-muted">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-atelier-signal opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-atelier-signal"></span>
            </span>
            <span className="tracking-wider">SYS.ONLINE</span>
          </div>

          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, '#contact')}
            className="group flex items-center gap-2 px-4 py-2 bg-atelier-stark hover:bg-atelier-signal text-atelier-ink hover:text-white font-semibold text-xs tracking-wider uppercase transition-all duration-200"
          >
            <span>Dispatch</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded bg-atelier-ink-elevated border border-atelier-ink-border text-atelier-stark focus:outline-none"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="w-5 h-5 text-atelier-signal" /> : <Menu className="w-5 h-5" />}
        </button>

      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#08080A]/95 border-b border-atelier-ink-border px-6 py-8"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="flex items-center justify-between text-sm uppercase tracking-wider text-atelier-muted hover:text-atelier-signal py-2 border-b border-white/[0.05]"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-atelier-signal text-xs">{link.num}</span>
                    <span>{link.label}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 opacity-50" />
                </a>
              ))}
              <div className="pt-4">
                <a
                  href="#contact"
                  onClick={(e) => handleScrollTo(e, '#contact')}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-atelier-signal text-white text-xs font-semibold uppercase tracking-wider"
                >
                  <span>Dispatch Transmission</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
