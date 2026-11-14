import React, { useState, useEffect } from 'react';
import { ArrowUp, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function NexusFooter({ onOpenTerminal }) {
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
    <footer className="relative bg-[#0A0C0B] text-nexus-muted border-t border-nexus-border py-16 px-6 sm:px-10 font-mono text-xs">
      <div className="max-w-[1440px] mx-auto space-y-12">
        
        {/* Top Footprint */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 bg-nexus-lime" />
              <span className="font-bold text-nexus-white tracking-technical-wide uppercase">
                PROJECT NEXUS // DIGITAL UNIVERSE
              </span>
            </div>
            <p className="text-[11px] leading-relaxed max-w-sm text-nexus-muted font-sans">
              An interactive engineering universe combining procedural WebGL kinematics, variable typography, and deterministic software architecture.
            </p>
            <div className="flex items-center gap-3 text-[11px] text-nexus-muted">
              <span>LOCAL CLK:</span>
              <span className="text-nexus-lime font-semibold">{clock || '00:00:00'}</span>
              <span>·</span>
              <span className="text-emerald-400">TELEMETRY: OPTIMAL</span>
            </div>
          </div>

          <div className="md:col-span-4 grid grid-cols-2 gap-4 text-xs">
            <div className="space-y-2">
              <span className="text-nexus-white uppercase tracking-wider block font-semibold text-[10px]">
                Subsystems
              </span>
              <ul className="space-y-1.5 text-nexus-muted">
                <li><a href="#thesis" className="hover:text-nexus-lime transition-colors duration-200">01 // Thesis</a></li>
                <li><a href="#universe" className="hover:text-nexus-lime transition-colors duration-200">02 // Universe</a></li>
                <li><a href="#works" className="hover:text-nexus-lime transition-colors duration-200">03 // Case Studies</a></li>
                <li><a href="#notes" className="hover:text-nexus-lime transition-colors duration-200">04 // Field Notes</a></li>
              </ul>
            </div>
            <div className="space-y-2">
              <span className="text-nexus-white uppercase tracking-wider block font-semibold text-[10px]">
                Credentials
              </span>
              <ul className="space-y-1.5 text-nexus-muted">
                <li><a href="#ledger" className="hover:text-nexus-lime transition-colors duration-200">05 // Ledger</a></li>
                <li><a href="#dossier" className="hover:text-nexus-lime transition-colors duration-200">06 // Dossier</a></li>
                <li><a href="#contact" className="hover:text-nexus-lime transition-colors duration-200">07 // Ingestion</a></li>
                <li>
                  <button type="button" onClick={onOpenTerminal} className="hover:text-nexus-lime transition-colors duration-200">
                    &gt;_ CLI Session
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between space-y-4">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-nexus-surface hover:bg-nexus-lime border border-nexus-border hover:border-nexus-lime text-nexus-white hover:text-nexus-ink uppercase tracking-wider transition-all duration-200 rounded-xl group font-bold shadow-md"
              aria-label="Return to top"
            >
              <span>Ascend to Top</span>
              <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </button>

            <div className="text-[11px] text-nexus-muted sm:text-right">
              <div>LAT 37°46'N · LON 122°25'W</div>
              <div className="text-nexus-lime font-semibold">STATUS: 60FPS THREE.JS WEBGL</div>
            </div>
          </div>

        </div>

        {/* Bottom Hairline */}
        <div className="pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-nexus-muted">
          <div>
            © {new Date().getFullYear()} {personal.name}. All engineering rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>NEXUS_CORE v5.2</span>
            <span>·</span>
            <span>DETERMINISTIC ARCHITECTURE</span>
            <span>·</span>
            <span>ZERO GENERIC TEMPLATES</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
