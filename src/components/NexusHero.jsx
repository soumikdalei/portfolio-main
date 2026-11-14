import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, CornerDownRight, Download, Terminal, Compass, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import NexusArtifact from './NexusArtifact';

const lineRevealVariant = {
  hidden: { y: '110%', opacity: 0 },
  visible: (custom) => ({
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.9,
      delay: custom * 0.12,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export default function NexusHero({ onOpenTerminal }) {
  const { personal } = portfolioData;

  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-32 pb-12 px-6 sm:px-10 max-w-[1440px] mx-auto border-x border-nexus-border atmospheric-carbon overflow-hidden">
      
      {/* Background Spatial Grid */}
      <div className="absolute inset-0 bg-schematic-grid pointer-events-none opacity-20" />

      {/* Atmospheric Ambient Light Blooms */}
      <div className="absolute -top-32 left-1/4 w-[500px] h-[500px] bg-nexus-lime/[0.04] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 -right-20 w-[450px] h-[450px] bg-nexus-cobalt/[0.04] rounded-full blur-[150px] pointer-events-none" />

      {/* Top Identity & Coordinate Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-nexus-border font-mono text-xs text-nexus-muted">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3"
        >
          <span className="w-2.5 h-2.5 bg-nexus-lime animate-pulse" />
          <span className="text-nexus-white font-bold tracking-technical-wide uppercase">
            PROJECT NEXUS // SYSTEM CORE v5.2
          </span>
          <span className="hidden sm:inline text-nexus-border">|</span>
          <span className="hidden sm:inline text-nexus-muted">SYS_TOPOLOGY: STABLE</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-5 text-[11px]"
        >
          <span className="hidden md:inline">COORDINATES: 37°46'N 122°25'W</span>
          <span className="px-2.5 py-0.5 rounded bg-nexus-surface border border-nexus-border text-nexus-lime font-medium tracking-wide">
            {personal.status.label}
          </span>
        </motion.div>
      </div>

      {/* Main Composition: Cinematic Title Sequence + Procedural Three.js Artifact */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 my-auto py-12 items-center">
        
        {/* Left: Masked Cinematic Typography & Technical Declarations */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Identity Tag */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-3 px-3.5 py-1.5 bg-nexus-surface border-l-2 border-nexus-lime font-mono text-xs text-nexus-muted uppercase tracking-wider rounded-r"
          >
            <span className="text-nexus-white font-bold">{personal.name}</span>
            <span className="text-nexus-border">/</span>
            <span className="text-nexus-lime font-medium">{personal.title}</span>
          </motion.div>

          {/* Masked Monumental Display Headline */}
          <div className="space-y-1">
            
            {/* Line 1: Subhead Category */}
            <div className="overflow-hidden">
              <motion.div
                custom={1}
                initial="hidden"
                animate="visible"
                variants={lineRevealVariant}
                className="font-mono text-xs sm:text-sm text-nexus-lime tracking-technical-wide uppercase font-bold"
              >
                // ARCHITECTING DETERMINISTIC INTELLIGENCE
              </motion.div>
            </div>

            {/* Line 2: Monumental Sans */}
            <div className="overflow-hidden pt-1">
              <motion.div
                custom={2}
                initial="hidden"
                animate="visible"
                variants={lineRevealVariant}
                className="text-5xl sm:text-7xl md:text-8xl xl:text-9xl font-bold tracking-display-ultratight text-nexus-white uppercase leading-[0.9]"
              >
                The Digital
              </motion.div>
            </div>

            {/* Line 3: Italic Serif Contrast */}
            <div className="overflow-hidden">
              <motion.div
                custom={3}
                initial="hidden"
                animate="visible"
                variants={lineRevealVariant}
                className="text-5xl sm:text-7xl md:text-8xl xl:text-9xl font-serif italic font-normal text-nexus-white tracking-tight leading-[0.9] pl-2 sm:pl-4 flex items-baseline gap-1"
              >
                <span>Universe</span>
                <span className="text-nexus-lime font-sans font-extrabold not-italic">.</span>
              </motion.div>
            </div>

          </div>

          {/* Engineering Domain Ticker */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-wrap gap-2 font-mono text-[11px] text-nexus-muted"
          >
            <span className="px-2.5 py-1 bg-nexus-surface border border-nexus-border rounded text-nexus-white">
              [ 01 // AUTONOMOUS AGENTS ]
            </span>
            <span className="px-2.5 py-1 bg-nexus-surface border border-nexus-border rounded text-nexus-white">
              [ 02 // DISTRIBUTED TOPOLOGIES ]
            </span>
            <span className="px-2.5 py-1 bg-nexus-surface border border-nexus-border rounded text-nexus-white">
              [ 03 // SUB-SECOND INFERENCE ]
            </span>
          </motion.div>

          {/* Authentic Technical Thesis */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="text-sm sm:text-base text-nexus-muted leading-relaxed max-w-xl font-normal font-sans"
          >
            {personal.tagline} Replacing boilerplate with verifiable evaluator loops, scalable state machines, and microsecond latency bounds.
          </motion.p>

          {/* Actions Bar */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs"
          >
            <a
              href="#universe"
              className="group relative inline-flex items-center gap-3 px-6 py-4 bg-nexus-lime hover:bg-white text-black font-bold uppercase tracking-wider transition-all duration-200 shadow-[0_0_30px_rgba(204,255,0,0.35)] rounded"
            >
              <span>Explore Interactive Universe</span>
              <CornerDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href={personal.resume.url}
              download={personal.resume.fileName}
              className="inline-flex items-center gap-3 px-6 py-4 bg-nexus-surface hover:bg-nexus-elevated border border-nexus-border hover:border-nexus-lime text-nexus-white uppercase tracking-wider transition-all duration-200 rounded"
            >
              <Download className="w-4 h-4 text-nexus-lime" />
              <span>Dossier (PDF)</span>
              <span className="text-[10px] text-nexus-muted">{personal.resume.fileSize}</span>
            </a>

            <button
              type="button"
              onClick={onOpenTerminal}
              className="p-4 bg-nexus-surface hover:bg-nexus-elevated border border-nexus-border hover:border-nexus-lime text-nexus-lime transition-all duration-200 rounded"
              title="Launch Terminal Session"
              aria-label="Open CLI Terminal"
            >
              <Terminal className="w-4 h-4" />
            </button>
          </motion.div>

        </div>

        {/* Right: Three.js Kinetic Engineering Artifact Container */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full aspect-square max-w-[420px] rounded-2xl bg-nexus-surface/90 border border-nexus-border p-6 shadow-2xl flex flex-col justify-between overflow-hidden glow-lime/10"
          >
            {/* Header Stamp */}
            <div className="flex items-center justify-between pb-3 border-b border-nexus-border font-mono text-[10px] text-nexus-muted select-none">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-nexus-lime" />
                <span>KINETIC_MESH // TENSOR_CORE_01</span>
              </span>
              <span className="text-nexus-lime font-bold">LIVE THREE.JS</span>
            </div>

            {/* The 3D Component */}
            <div className="my-auto">
              <NexusArtifact />
            </div>

            {/* Telemetry Footer */}
            <div className="pt-3 border-t border-nexus-border font-mono text-[10px] text-nexus-muted flex items-center justify-between select-none">
              <span>CURSOR POINTER RAYCASTING</span>
              <span className="text-nexus-white font-semibold">60 FPS DETERMINISTIC</span>
            </div>

          </motion.div>
        </div>

      </div>

      {/* Bottom Architectural Legend Bar */}
      <div className="relative z-10 pt-6 border-t border-nexus-border flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-nexus-muted">
        <div className="flex items-center gap-5">
          <span>01 // THESIS</span>
          <span>→</span>
          <span>02 // UNIVERSE</span>
          <span>→</span>
          <span>03 // CASE STUDIES</span>
          <span>→</span>
          <span>04 // FIELD NOTES</span>
        </div>

        <a
          href="#thesis"
          className="group flex items-center gap-2 text-nexus-white hover:text-nexus-lime transition-colors uppercase tracking-wider"
        >
          <span>Descend into thesis</span>
          <ArrowDown className="w-3.5 h-3.5 text-nexus-lime transition-transform duration-200 group-hover:translate-y-1" />
        </a>
      </div>

    </section>
  );
}
