import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import Magnetic from './Magnetic';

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
    <footer className="relative bg-nexus-footer text-nexus-muted border-t border-nexus-border py-12 sm:py-14 px-4 sm:px-6 lg:px-10 font-mono text-xs">
      <div className="max-w-[1440px] mx-auto space-y-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 bg-nexus-lime" />
              <span className="font-bold text-nexus-white tracking-technical-wide uppercase">
                {personal.name} — {personal.title}
              </span>
            </div>
            <p className="text-xs leading-relaxed max-w-sm text-nexus-muted font-sans">
              Engineered with React, real-time 2D spring &amp; queuing physics, and Framer Motion kinematics.
            </p>
            <div className="flex items-center gap-3 text-[11px] text-nexus-muted">
              <span>Local Time:</span>
              <span className="text-nexus-lime font-semibold">{clock || '00:00:00'}</span>
            </div>
          </div>

          <div className="md:col-span-4 grid grid-cols-2 gap-4 text-xs">
            <div className="space-y-2">
              <span className="text-nexus-white uppercase tracking-wider block font-semibold text-[10px]">
                Architecture
              </span>
              <ul className="space-y-1.5 text-nexus-muted">
                <li><a href="#thesis" className="hover:text-nexus-lime transition-colors duration-200">01 Philosophy</a></li>
                <li><a href="#universe" className="hover:text-nexus-lime transition-colors duration-200">02 Topology</a></li>
                <li><a href="#simulator" className="hover:text-nexus-lime transition-colors duration-200">03 Simulator</a></li>
                <li><a href="#works" className="hover:text-nexus-lime transition-colors duration-200">04 Case Studies</a></li>
              </ul>
            </div>
            <div className="space-y-2">
              <span className="text-nexus-white uppercase tracking-wider block font-semibold text-[10px]">
                Record
              </span>
              <ul className="space-y-1.5 text-nexus-muted">
                <li><a href="#notes" className="hover:text-nexus-lime transition-colors duration-200">05 Field Notes</a></li>
                <li><a href="#ledger" className="hover:text-nexus-lime transition-colors duration-200">06 Work &amp; Edu</a></li>
                <li><a href="#dossier" className="hover:text-nexus-lime transition-colors duration-200">07 Resume</a></li>
                <li>
                  <button type="button" onClick={onOpenTerminal} className="hover:text-nexus-lime transition-colors duration-200">
                    &gt;_ CLI Terminal
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between space-y-4">
            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-nexus-surface hover:bg-nexus-lime border border-nexus-border hover:border-nexus-lime text-nexus-white hover:text-nexus-ink uppercase tracking-wider transition-colors duration-200 rounded-xl group font-bold shadow-md"
                aria-label="Back to top"
              >
                <span>Back to Top</span>
                <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
              </button>
            </Magnetic>
          </div>

        </div>

        <div className="pt-6 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-nexus-muted">
          <div>
            © {new Date().getFullYear()} {personal.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-3">
            <span>React 18</span>
            <span>·</span>
            <span>Physics Canvas</span>
            <span>·</span>
            <span>Framer Motion</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
