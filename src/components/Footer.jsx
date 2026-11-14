import React, { useState, useEffect } from 'react';
import { ArrowUp, Terminal, Shield, Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { personal } = portfolioData;
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-obsidian-border bg-obsidian-void text-text-secondary py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Top Footer Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Identity & Mission */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-obsidian-surface border border-obsidian-border flex items-center justify-center">
                <Terminal className="w-4 h-4 text-cobalt-400" />
              </div>
              <span className="font-mono text-sm font-bold text-white tracking-wider">
                OBSIDIAN // SYSTEMS
              </span>
            </div>
            <p className="text-xs text-text-muted leading-relaxed max-w-sm">
              Designed with monolithic precision, deep contrast hierarchy, and fluid micro-interactions for modern engineering professionals.
            </p>
            <div className="flex items-center gap-3 font-mono text-[11px] text-text-muted">
              <span>LOCAL CLOCK:</span>
              <span className="text-cobalt-400 font-semibold">{time || '00:00:00'}</span>
              <span>·</span>
              <span className="text-emerald-400">TELEMETRY: STABLE</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-4 font-mono text-xs">
            <div className="space-y-2.5">
              <span className="text-text-primary uppercase tracking-wider block font-semibold text-[11px]">
                Architecture
              </span>
              <ul className="space-y-2 text-text-muted">
                <li><a href="#about" className="hover:text-white transition-colors">01 // Profile</a></li>
                <li><a href="#skills" className="hover:text-white transition-colors">02 // Expertise</a></li>
                <li><a href="#experience" className="hover:text-white transition-colors">03 // Timeline</a></li>
                <li><a href="#projects" className="hover:text-white transition-colors">04 // Systems</a></li>
              </ul>
            </div>
            <div className="space-y-2.5">
              <span className="text-text-primary uppercase tracking-wider block font-semibold text-[11px]">
                Credentials
              </span>
              <ul className="space-y-2 text-text-muted">
                <li><a href="#education" className="hover:text-white transition-colors">05 // Academics</a></li>
                <li><a href="#certifications" className="hover:text-white transition-colors">06 // Badges</a></li>
                <li><a href="#resume" className="hover:text-white transition-colors">07 // Dossier</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">08 // Ingestion</a></li>
              </ul>
            </div>
          </div>

          {/* Back to Top & System Telemetry */}
          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between space-y-4">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-obsidian-surface hover:bg-obsidian-elevated border border-obsidian-border text-xs font-mono text-text-primary transition-all group"
              aria-label="Return to top of page"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-4 h-4 text-cobalt-400 transition-transform group-hover:-translate-y-1" />
            </button>

            <div className="flex items-center gap-3">
              <a
                href={personal.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-obsidian-surface border border-obsidian-border hover:border-cobalt-500/50 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personal.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-obsidian-surface border border-obsidian-border hover:border-cobalt-500/50 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={personal.contact.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-obsidian-surface border border-obsidian-border hover:border-cobalt-500/50 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personal.contact.email}`}
                className="p-2 rounded-lg bg-obsidian-surface border border-obsidian-border hover:border-cobalt-500/50 hover:text-white transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Hairline Bar */}
        <div className="pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-text-muted">
          <div>
            © {new Date().getFullYear()} {personal.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>OBSIDIAN_UI v2.4.0</span>
            <span>·</span>
            <span>REACT 18 + TAILWIND</span>
            <span>·</span>
            <span>WCAG AAA</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
