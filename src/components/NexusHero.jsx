import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, CornerDownRight, Download, Terminal, Compass, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import NexusArtifact from './NexusArtifact';

export default function NexusHero({ onOpenTerminal }) {
  const { personal } = portfolioData;

  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-32 pb-12 px-6 sm:px-10 max-w-[1440px] mx-auto border-x border-nexus-border bg-nexus-carbon overflow-hidden">
      
      {/* Background Spatial Grid */}
      <div className="absolute inset-0 bg-schematic-grid pointer-events-none opacity-25" />

      {/* Top Identity & Coordinate Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-nexus-border font-mono text-xs text-nexus-muted">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 bg-nexus-lime" />
          <span className="text-nexus-white font-bold tracking-technical-wide uppercase">
            PROJECT NEXUS // EDITION 05
          </span>
          <span className="hidden sm:inline text-nexus-border">|</span>
          <span className="hidden sm:inline text-nexus-muted">SYS_TOPOLOGY: STABLE</span>
        </div>

        <div className="flex items-center gap-5 text-[11px]">
          <span className="hidden md:inline">LAT 37°46'N · LON 122°25'W</span>
          <span className="px-2 py-0.5 rounded bg-nexus-surface border border-nexus-border text-nexus-lime font-medium">
            {personal.status.label}
          </span>
        </div>
      </div>

      {/* Main Composition: Left Monumental Editorial / Right 3D Kinetic Artifact */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 my-auto py-10 items-center">
        
        {/* Left: Typography & Intent */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Identity Tag */}
          <div className="inline-flex items-center gap-3 px-3 py-1 bg-nexus-surface border-l-2 border-nexus-lime font-mono text-xs text-nexus-muted uppercase tracking-wider">
            <span className="text-nexus-white font-semibold">{personal.name}</span>
            <span>—</span>
            <span className="text-nexus-lime">{personal.title}</span>
          </div>

          {/* Monumental Headline */}
          <div className="space-y-3">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-display-tight text-nexus-white uppercase leading-[0.92]"
            >
              <span>The Digital</span>
              <br />
              <span className="font-serif italic font-normal text-nexus-white lowercase tracking-normal pl-2 sm:pl-4">
                Universe.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-mono text-xs sm:text-sm text-nexus-muted uppercase tracking-technical-wide pt-3 max-w-xl"
            >
              // Next-Generation AI Engineering, Distributed Topologies, and Kinetic Craftsmanship.
            </motion.p>
          </div>

          {/* Elevator Narrative */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-sm sm:text-base text-nexus-muted leading-relaxed max-w-xl font-normal font-sans"
          >
            {personal.tagline} Replacing bloated templates with verifiable evaluator loops, scalable state machines, and microsecond latency bounds.
          </motion.p>

          {/* Actions Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs"
          >
            <a
              href="#universe"
              className="group inline-flex items-center gap-3 px-6 py-4 bg-nexus-lime hover:bg-white text-black font-bold uppercase tracking-wider transition-all shadow-[0_0_25px_rgba(204,255,0,0.3)]"
            >
              <span>Explore Interactive Universe</span>
              <CornerDownRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href={personal.resume.url}
              download={personal.resume.fileName}
              className="inline-flex items-center gap-3 px-6 py-4 bg-nexus-surface hover:bg-nexus-elevated border border-nexus-border hover:border-nexus-lime text-nexus-white uppercase tracking-wider transition-all"
            >
              <Download className="w-4 h-4 text-nexus-lime" />
              <span>Dossier (PDF)</span>
              <span className="text-[10px] text-nexus-muted">{personal.resume.fileSize}</span>
            </a>

            <button
              type="button"
              onClick={onOpenTerminal}
              className="p-4 bg-nexus-surface hover:bg-nexus-elevated border border-nexus-border hover:border-nexus-lime text-nexus-lime transition-all"
              title="Launch Terminal Session"
              aria-label="Open CLI Terminal"
            >
              <Terminal className="w-4 h-4" />
            </button>
          </motion.div>

        </div>

        {/* Right: Three.js Kinetic Engineering Artifact */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <div className="relative w-full aspect-square max-w-[420px] rounded-2xl bg-nexus-surface/80 border border-nexus-border p-6 shadow-2xl flex flex-col justify-between overflow-hidden">
            
            {/* Header Stamp */}
            <div className="flex items-center justify-between pb-3 border-b border-nexus-border font-mono text-[10px] text-nexus-muted select-none">
              <span>ARTIFACT // KINETIC_MESH_01</span>
              <span className="text-nexus-lime font-bold">LIVE WEBGL</span>
            </div>

            {/* The 3D Component */}
            <div className="my-auto">
              <NexusArtifact />
            </div>

            {/* Telemetry Footer */}
            <div className="pt-3 border-t border-nexus-border font-mono text-[10px] text-nexus-muted flex items-center justify-between select-none">
              <span>DRAG / HOVER TO ROTATE</span>
              <span className="text-nexus-white font-semibold">TENSOR_CORE</span>
            </div>

          </div>
        </div>

      </div>

      {/* Bottom Architectural Bar */}
      <div className="relative z-10 pt-6 border-t border-nexus-border flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-nexus-muted">
        <div className="flex items-center gap-6">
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
          <ArrowDown className="w-3.5 h-3.5 text-nexus-lime transition-transform group-hover:translate-y-1" />
        </a>
      </div>

    </section>
  );
}
