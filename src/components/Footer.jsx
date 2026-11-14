import React, { useState, useEffect } from 'react';
import { ArrowUp, Terminal, Shield } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { personal } = portfolioData;
  const [clock, setClock] = useState('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setClock(now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#050507] text-atelier-muted border-t border-atelier-ink-border py-16 px-6 sm:px-10 font-mono text-xs">
      <div className="max-w-[1400px] mx-auto space-y-12">
        
        {/* Top Footprint */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 bg-atelier-signal" />
              <span className="font-bold text-atelier-stark tracking-technical-wide uppercase">
                THE SYSTEMS ATELIER // 2024-2025
              </span>
            </div>
            <p className="text-[11px] leading-relaxed max-w-sm text-atelier-muted font-sans">
              An engineering identity combining experimental editorial design, mathematical drafting grids, and deterministic systems software.
            </p>
            <div className="flex items-center gap-3 text-[11px] text-atelier-muted">
              <span>LOCAL CLOCK:</span>
              <span className="text-atelier-signal font-semibold">{clock || '00:00:00'}</span>
              <span>·</span>
              <span className="text-emerald-400">STATE: NOMINAL</span>
            </div>
          </div>

          <div className="md:col-span-4 grid grid-cols-2 gap-4 text-xs">
            <div className="space-y-2">
              <span className="text-atelier-stark uppercase tracking-wider block font-semibold text-[10px]">
                Subsystems
              </span>
              <ul className="space-y-1.5 text-atelier-muted">
                <li><a href="#thesis" className="hover:text-atelier-signal transition-colors">01 // Thesis</a></li>
                <li><a href="#topology" className="hover:text-atelier-signal transition-colors">02 // Topology</a></li>
                <li><a href="#works" className="hover:text-atelier-signal transition-colors">03 // Case Studies</a></li>
              </ul>
            </div>
            <div className="space-y-2">
              <span className="text-atelier-stark uppercase tracking-wider block font-semibold text-[10px]">
                Credentials
              </span>
              <ul className="space-y-1.5 text-atelier-muted">
                <li><a href="#ledger" className="hover:text-atelier-signal transition-colors">04 // Ledger</a></li>
                <li><a href="#dossier" className="hover:text-atelier-signal transition-colors">05 // Dossier</a></li>
                <li><a href="#contact" className="hover:text-atelier-signal transition-colors">06 // Ingestion</a></li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between space-y-4">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-atelier-ink-card hover:bg-atelier-signal border border-atelier-ink-border hover:border-atelier-signal text-atelier-stark hover:text-white uppercase tracking-wider transition-all duration-200 group"
              aria-label="Return to top"
            >
              <span>Ascend to Top</span>
              <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
            </button>

            <div className="text-[11px] text-atelier-muted sm:text-right">
              <div>LAT: 37°46'N · LON: 122°25'W</div>
              <div className="text-atelier-signal">PRECISION GRADE // AWWWARDS TIER</div>
            </div>
          </div>

        </div>

        {/* Bottom Hairline */}
        <div className="pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-atelier-muted">
          <div>
            © {new Date().getFullYear()} {personal.name}. All engineering rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>ATELIER_SPEC v3.0</span>
            <span>·</span>
            <span>ZERO GENERIC TEMPLATES</span>
            <span>·</span>
            <span>DETERMINISTIC COMPUTING</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
