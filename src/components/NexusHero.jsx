import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import HeroIronManHUD from './HeroIronManHUD';
import Magnetic from './Magnetic';
import { maskedLineVariant } from '../utils/motion';

export default function NexusHero({ onOpenTerminal }) {
  const { personal } = portfolioData;
  const [hudTelemetry, setHudTelemetry] = useState({
    powerKw: 0,
    status: 'STANDBY',
    recoilN: 0,
    dt: '16.7',
    firing: false,
  });

  const handleHudTelemetry = useCallback((next) => {
    setHudTelemetry(next);
  }, []);

  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-between pt-24 sm:pt-28 pb-8 sm:pb-10 px-4 sm:px-6 lg:px-10 max-w-[1440px] mx-auto border-x border-nexus-border atmospheric-carbon overflow-hidden">
      {/* Subtle Blueprint Grid */}
      <div className="absolute inset-0 bg-schematic-grid pointer-events-none opacity-25" />

      {/* Controlled Atmospheric Illumination */}
      <div className="absolute -top-32 left-1/4 w-[480px] h-[480px] bg-nexus-lime/[0.04] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 -right-24 w-[420px] h-[420px] bg-nexus-cobalt/[0.04] rounded-full blur-[150px] pointer-events-none" />

      {/* Top Metadata Strip */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-nexus-border font-mono text-[11px] text-nexus-muted">
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3"
        >
          <span className="w-2 h-2 rounded-full bg-nexus-lime" />
          <span className="text-nexus-white font-semibold tracking-wider uppercase">
            {personal.name}
          </span>
          <span className="text-nexus-border">/</span>
          <span className="text-nexus-warm">{personal.title}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="flex items-center gap-4"
        >
          <span className="hidden md:inline text-nexus-muted">{personal.status.location}</span>
          {personal.status.available && (
            <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-nexus-surface border border-nexus-border text-nexus-lime">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-nexus-lime opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-nexus-lime" />
              </span>
              <span>{personal.status.label}</span>
            </span>
          )}
        </motion.div>
      </div>

      {/* Main Split: Editorial Typography + Interactive Mark-50 Repulsor Card */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 my-auto py-10 items-center">
        
        {/* Left: Art-Directed Display Typography */}
        <div className="lg:col-span-7 space-y-7">
          
          <div className="space-y-1.5">
            <div className="overflow-hidden">
              <motion.p
                custom={1}
                initial="hidden"
                animate="visible"
                variants={maskedLineVariant}
                className="font-mono text-xs sm:text-sm text-nexus-lime tracking-technical-wide uppercase font-semibold"
              >
                Full-Stack Systems &amp; Applied AI Engineering
              </motion.p>
            </div>

            <div className="overflow-hidden pt-1">
              <motion.h1
                custom={2}
                initial="hidden"
                animate="visible"
                variants={maskedLineVariant}
                className="text-[clamp(2.25rem,6.4vw,6.25rem)] font-bold tracking-display-ultratight text-nexus-white leading-[0.96]"
              >
                Resilient systems,
              </motion.h1>
            </div>

            <div className="overflow-hidden">
              <motion.div
                custom={3}
                initial="hidden"
                animate="visible"
                variants={maskedLineVariant}
                className="text-[clamp(2.25rem,6.4vw,6.25rem)] font-serif italic font-normal text-nexus-white tracking-tight leading-[0.96] flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5"
              >
                <span>from kernel to</span>
                <span className="text-nexus-lime not-italic font-sans font-bold tracking-display-tight">
                  interface.
                </span>
              </motion.div>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base text-nexus-warm leading-relaxed max-w-xl font-normal font-sans"
          >
            {personal.tagline} Bridging low-latency distributed backends, deterministic AI pipelines, and tactile, physics-driven web interfaces.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-nexus-muted"
          >
            <span className="px-2.5 py-1 rounded bg-nexus-surface border border-nexus-border text-nexus-white">
              GenAI &amp; RAG: LangChain · LangGraph · LLMs · Qdrant
            </span>
            <span className="px-2.5 py-1 rounded bg-nexus-surface border border-nexus-border text-nexus-white">
              Full-Stack: React.js · Node.js · Flask · FastAPI · MongoDB · SQL
            </span>
            <span className="px-2.5 py-1 rounded bg-nexus-surface border border-nexus-border text-nexus-white">
              Core &amp; Ops: Python · Java · JS · TensorFlow · Docker · n8n
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs"
          >
            <Magnetic strength={0.25}>
              <a
                href="#works"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-nexus-lime hover:bg-nexus-white text-nexus-ink font-bold uppercase tracking-wider transition-colors duration-200 shadow-[0_0_28px_rgb(var(--nx-accent)/0.28)] rounded-lg"
              >
                <span>Explore Selected Work</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>

            <Magnetic strength={0.2}>
              <a
                href={personal.resume.url}
                download={personal.resume.fileName}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 bg-nexus-surface hover:bg-nexus-elevated border border-nexus-border hover:border-nexus-lime text-nexus-white uppercase tracking-wider transition-colors duration-200 rounded-lg"
              >
                <Download className="w-4 h-4 text-nexus-lime" />
                <span>Resume</span>
                <span className="text-[10px] text-nexus-muted">{personal.resume.fileSize}</span>
              </a>
            </Magnetic>

            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-2 px-4 py-3.5 bg-nexus-surface hover:bg-nexus-elevated border border-nexus-border hover:border-nexus-lime text-nexus-lime transition-colors duration-200 rounded-lg"
                title="Open Interactive Engineering CLI"
                aria-label="Open CLI Terminal"
              >
                <Terminal className="w-4 h-4" />
                <span className="hidden sm:inline">CLI</span>
              </button>
            </Magnetic>
          </motion.div>

        </div>

        {/* Right: Clean Interactive Mark-50 Repulsor Card */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[420px] rounded-2xl bg-nexus-surface/90 border border-nexus-border p-5 shadow-2xl flex flex-col justify-between overflow-hidden"
          >
            {/* Header Telemetry */}
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-nexus-border font-mono text-[10px] text-nexus-muted select-none">
              <span className="flex items-center gap-1.5">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    hudTelemetry.firing ? 'bg-sky-400 animate-ping' : 'bg-nexus-lime'
                  }`}
                />
                <span className="text-nexus-white font-semibold">MK-50 // REPULSOR_HUD</span>
              </span>
              <span className={hudTelemetry.firing ? 'text-sky-400 font-bold' : 'text-nexus-lime font-semibold'}>
                {hudTelemetry.status}
              </span>
            </div>

            {/* Interactive Mark-50 Canvas */}
            <div className="py-3">
              <HeroIronManHUD onTelemetry={handleHudTelemetry} />
            </div>

            {/* Real-Time Physics Readout */}
            <div className="pt-3 border-t border-nexus-border font-mono text-[10px] text-nexus-muted flex items-center justify-between select-none">
              <span>HOVER HAND TO FIRE</span>
              <div className="flex items-center gap-3 text-nexus-white">
                <span>
                  OUT: <strong className="text-nexus-lime">{hudTelemetry.powerKw}</strong> kW
                </span>
                <span className="hidden sm:inline">
                  F: <strong className="text-sky-400">{hudTelemetry.recoilN}</strong> N
                </span>
              </div>
            </div>
          </motion.div>
        </div>

      </div>

      {/* Bottom Section Progression & Scroll Cue */}
      <div className="relative z-10 pt-5 border-t border-nexus-border flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-nexus-muted">
        <div className="flex flex-wrap items-center gap-4">
          <a href="#thesis" className="hover:text-nexus-white transition-colors">01 Philosophy</a>
          <span className="opacity-30">·</span>
          <a href="#universe" className="hover:text-nexus-white transition-colors">02 Skill Topology</a>
          <span className="opacity-30">·</span>
          <a href="#simulator" className="hover:text-nexus-white transition-colors">03 Pipeline Sandbox</a>
          <span className="opacity-30">·</span>
          <a href="#works" className="hover:text-nexus-white transition-colors">04 Projects</a>
        </div>

        <a
          href="#thesis"
          className="group flex items-center gap-2 text-nexus-white hover:text-nexus-lime transition-colors uppercase tracking-wider"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="w-3.5 h-3.5 text-nexus-lime transition-transform duration-200 group-hover:translate-y-1" />
        </a>
      </div>

    </section>
  );
}
