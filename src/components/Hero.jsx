import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, FileText, CornerDownRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { personal } = portfolioData;
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      const { clientX, clientY } = e;
      const xNorm = (clientX / window.innerWidth - 0.5) * 20;
      const yNorm = (clientY / window.innerHeight - 0.5) * 20;
      setMousePos({ x: xNorm, y: yNorm });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-32 pb-12 px-6 sm:px-10 max-w-[1400px] mx-auto border-x border-atelier-ink-border bg-[#08080A] overflow-hidden">
      
      {/* Background Technical Grid Layer */}
      <div className="absolute inset-0 bg-schematic-grid pointer-events-none opacity-40" />

      {/* Top Editorial Metadata Banner */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-atelier-ink-border font-mono text-[11px] text-atelier-muted">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 bg-atelier-signal" />
          <span className="text-atelier-stark uppercase tracking-technical-wide">
            RECORD: 2024-2025 // EDITION 04
          </span>
          <span className="hidden sm:inline text-atelier-ink-border">|</span>
          <span className="hidden sm:inline">STATE: PRODUCTION DETERMINISTIC</span>
        </div>

        <div className="flex items-center gap-6">
          <span className="hidden md:inline">COORDINATES: 37°46'N 122°25'W</span>
          <span className="px-2 py-0.5 rounded bg-atelier-ink-card border border-atelier-ink-border text-atelier-signal">
            STATUS // AVAILABLE FOR SELECT MANDATES
          </span>
        </div>
      </div>

      {/* Main Composition: Asymmetric Architectural Split */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 my-auto py-12 items-center">
        
        {/* Left Column: Monumental Typography */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Identity Stamp */}
          <div className="inline-flex items-center gap-3 px-3 py-1 bg-atelier-ink-card border-l-2 border-atelier-signal font-mono text-xs text-atelier-muted uppercase tracking-wider">
            <span>INDEX ID: {personal.initials}-SYS</span>
            <span className="text-atelier-stark font-semibold">{personal.name}</span>
            <span>—</span>
            <span className="text-atelier-signal">{personal.title}</span>
          </div>

          {/* Dramatic Typography Anchor */}
          <div className="space-y-2">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-7xl md:text-8xl xl:text-9xl font-bold tracking-display-tight text-atelier-stark uppercase leading-[0.92]"
            >
              <span>The Systems</span>
              <br />
              <span className="font-serif italic font-normal text-atelier-stark lowercase tracking-normal pl-2 sm:pl-4">
                Atelier.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-mono text-xs sm:text-sm text-atelier-muted tracking-technical-wide uppercase pt-4 max-w-xl"
            >
              // Architecting deterministic machine learning infrastructure, high-throughput microservices, and bespoke software systems.
            </motion.p>
          </div>

          {/* Editorial Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-sm sm:text-base text-atelier-muted leading-relaxed max-w-xl font-normal"
          >
            {personal.tagline} Replacing bloated boilerplate with rigorous state machines, verifiable evaluation loops, and microsecond latency bounds.
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap items-center gap-5 pt-4 font-mono text-xs"
          >
            <a
              href="#works"
              className="group inline-flex items-center gap-3 px-6 py-4 bg-atelier-signal hover:bg-atelier-signal-bright text-white font-semibold uppercase tracking-wider transition-all duration-200 shadow-[0_0_30px_rgba(255,68,0,0.3)]"
            >
              <span>Explore Case Studies</span>
              <span className="text-[10px] bg-black/20 px-1.5 py-0.5 rounded">[ 03 ]</span>
              <CornerDownRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href={personal.resume.url}
              download={personal.resume.fileName}
              className="inline-flex items-center gap-3 px-6 py-4 bg-atelier-ink-card hover:bg-atelier-ink-elevated border border-atelier-ink-border hover:border-atelier-stark text-atelier-stark uppercase tracking-wider transition-all duration-200"
            >
              <Download className="w-4 h-4 text-atelier-signal" />
              <span>Dossier (PDF)</span>
              <span className="text-[10px] text-atelier-muted font-normal">{personal.resume.fileSize}</span>
            </a>
          </motion.div>

        </div>

        {/* Right Column: Custom Animated Engineering Schematic Visualizer */}
        <div className="lg:col-span-4 flex justify-center">
          <motion.div
            style={{
              x: mousePos.x,
              y: mousePos.y,
            }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            className="relative w-full max-w-[380px] aspect-square rounded-lg bg-atelier-ink-card border border-atelier-ink-border p-6 font-mono text-[11px] flex flex-col justify-between overflow-hidden shadow-2xl"
          >
            {/* Corner Caliper Crosshairs */}
            <div className="absolute top-2 left-2 text-atelier-signal text-xs">+</div>
            <div className="absolute top-2 right-2 text-atelier-signal text-xs">+</div>
            <div className="absolute bottom-2 left-2 text-atelier-signal text-xs">+</div>
            <div className="absolute bottom-2 right-2 text-atelier-signal text-xs">+</div>

            {/* Schematic Header */}
            <div className="flex items-center justify-between pb-3 border-b border-atelier-ink-border text-atelier-muted">
              <span>SCHEMATIC // SYS_NODE</span>
              <span className="text-atelier-signal font-semibold">TENSOR_MESH</span>
            </div>

            {/* Custom Interactive SVG Schematic */}
            <div className="relative my-auto flex items-center justify-center py-6">
              <svg viewBox="0 0 240 240" className="w-56 h-56 text-atelier-muted">
                {/* Concentric Rulers */}
                <circle cx="120" cy="120" r="100" fill="none" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 3" opacity="0.4" />
                <circle cx="120" cy="120" r="70" fill="none" stroke="currentColor" strokeWidth="0.75" opacity="0.3" />
                <circle cx="120" cy="120" r="40" fill="none" stroke="#FF4400" strokeWidth="1" strokeDasharray="4 2" opacity="0.7" />
                
                {/* Coordinate Crosshairs */}
                <line x1="20" y1="120" x2="220" y2="120" stroke="currentColor" strokeWidth="0.75" opacity="0.3" />
                <line x1="120" y1="20" x2="120" y2="220" stroke="currentColor" strokeWidth="0.75" opacity="0.3" />
                
                {/* Triangular State Mesh */}
                <polygon points="120,45 185,155 55,155" fill="rgba(255, 68, 0, 0.05)" stroke="#FF4400" strokeWidth="1.5" />
                
                {/* Nodes with Pulse Indicators */}
                <circle cx="120" cy="45" r="5" fill="#FF4400" />
                <circle cx="185" cy="155" r="5" fill="#F7F7F8" />
                <circle cx="55" cy="155" r="5" fill="#F7F7F8" />
                <circle cx="120" cy="120" r="3" fill="#FF4400" />

                {/* Vector Annotations */}
                <text x="128" y="42" fill="#FF4400" fontSize="9" fontFamily="JetBrains Mono">N01: LLM</text>
                <text x="192" y="160" fill="#8E8E98" fontSize="9" fontFamily="JetBrains Mono">N02: DIST</text>
                <text x="10" y="160" fill="#8E8E98" fontSize="9" fontFamily="JetBrains Mono">N03: DATA</text>
                <text x="128" y="118" fill="#F7F7F8" fontSize="9" fontFamily="JetBrains Mono">CORE</text>
              </svg>
            </div>

            {/* Schematic Telemetry Footer */}
            <div className="pt-3 border-t border-atelier-ink-border flex items-center justify-between text-atelier-muted">
              <span>LATENCY: 4.2ms</span>
              <span className="text-atelier-stark">CONCURRENCY: 50K/s</span>
            </div>
          </motion.div>
        </div>

      </div>

      {/* Bottom Architectural Legend Strip */}
      <div className="relative z-10 pt-8 border-t border-atelier-ink-border flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-atelier-muted">
        <div className="flex items-center gap-6">
          <span>01 // EDITORIAL THESIS</span>
          <span>→</span>
          <span>02 // TOPOLOGY MAP</span>
          <span>→</span>
          <span>03 // CASE STUDIES</span>
        </div>

        <a
          href="#thesis"
          className="group flex items-center gap-2 text-atelier-stark hover:text-atelier-signal transition-colors uppercase tracking-wider"
        >
          <span>Descend into thesis</span>
          <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-1 text-atelier-signal" />
        </a>
      </div>

    </section>
  );
}
