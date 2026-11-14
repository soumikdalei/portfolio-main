import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail, Twitter, ShieldCheck, Terminal, Cpu } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { personal, about } = portfolioData;

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Top Operational Pill / Telemetry */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-obsidian-surface border border-obsidian-border text-xs font-mono text-text-secondary mb-8 shadow-inner"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cobalt-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cobalt-500"></span>
          </span>
          <span className="text-cobalt-400 font-medium">SYS.INIT //</span>
          <span>{personal.status.label}</span>
          <span className="text-obsidian-border">|</span>
          <span className="hidden sm:inline text-text-muted">{personal.status.location}</span>
        </motion.div>

        {/* Main Editorial Hero Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-8 flex flex-col space-y-6">
            
            {/* Name / Moniker */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.08]">
                <span>Building resilient</span>
                <br />
                <span className="bg-gradient-to-r from-cobalt-400 via-sky-300 to-neural-400 bg-clip-text text-transparent">
                  AI architectures
                </span>
                <br />
                <span className="text-text-secondary font-medium text-3xl sm:text-5xl md:text-6xl">
                  & distributed software.
                </span>
              </h1>
            </motion.div>

            {/* Candidate Identity Callout */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 py-1"
            >
              <div className="h-px w-8 bg-cobalt-500"></div>
              <span className="font-mono text-sm tracking-wide text-text-primary uppercase font-semibold">
                {personal.name}
              </span>
              <span className="text-text-muted font-mono text-xs">·</span>
              <span className="font-mono text-xs text-text-secondary">
                {personal.title}
              </span>
            </motion.div>

            {/* Elevator Narrative / Intro */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-2xl"
            >
              {personal.tagline} Focused on deterministic reliability, production LLM pipelines, high-throughput microservices, and modern user ergonomics.
            </motion.p>

            {/* CTAs Group */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4 pt-4"
            >
              {/* Primary CTA */}
              <a
                href="#projects"
                className="group relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-cobalt-600 hover:bg-cobalt-500 text-white text-sm font-medium tracking-wide transition-all duration-200 shadow-[0_0_25px_rgba(37,99,235,0.3)] hover:shadow-[0_0_35px_rgba(59,130,246,0.5)] active:scale-[0.98]"
              >
                <span>Explore Selected Work</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Secondary CTA: Download Resume */}
              <a
                href={personal.resume.url}
                download={personal.resume.fileName}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-obsidian-surface hover:bg-obsidian-elevated border border-obsidian-border hover:border-obsidian-border-hover text-text-primary text-sm font-mono transition-all duration-200 active:scale-[0.98]"
              >
                <Download className="w-4 h-4 text-cobalt-400" />
                <span>Download Résumé</span>
                <span className="text-[11px] px-1.5 py-0.5 rounded bg-white/[0.06] text-text-muted">
                  {personal.resume.fileSize}
                </span>
              </a>
            </motion.div>

            {/* Social Channels Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center gap-4 pt-4 text-text-muted"
            >
              <span className="font-mono text-xs uppercase tracking-wider">Connect:</span>
              <div className="flex items-center gap-2">
                <a
                  href={personal.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-obsidian-surface/60 border border-obsidian-border hover:border-cobalt-500/50 hover:text-white transition-colors"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={personal.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-obsidian-surface/60 border border-obsidian-border hover:border-cobalt-500/50 hover:text-white transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={personal.contact.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-obsidian-surface/60 border border-obsidian-border hover:border-cobalt-500/50 hover:text-white transition-colors"
                  aria-label="Twitter Profile"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${personal.contact.email}`}
                  className="p-2 rounded-lg bg-obsidian-surface/60 border border-obsidian-border hover:border-cobalt-500/50 hover:text-white transition-colors"
                  aria-label="Email Address"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Obsidian Core Card / Telemetry Visualizer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <div className="relative rounded-2xl bg-obsidian-surface/90 border border-obsidian-border p-6 shadow-2xl backdrop-blur-xl glow-cobalt overflow-hidden">
              
              {/* Corner decorative bracket */}
              <div className="absolute top-3 right-3 font-mono text-[10px] text-text-muted flex items-center gap-1">
                <Terminal className="w-3 h-3 text-cobalt-400" />
                <span>ARCH_SPEC // V2.4</span>
              </div>

              {/* Status Header */}
              <div className="flex items-center gap-3 pb-5 border-b border-obsidian-border">
                <div className="w-12 h-12 rounded-xl bg-obsidian-elevated border border-cobalt-500/30 flex items-center justify-center">
                  <Cpu className="w-6 h-6 text-cobalt-400" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white tracking-wide">
                    Engineering Profile
                  </h3>
                  <p className="text-xs font-mono text-cobalt-400">
                    Production Systems & ML
                  </p>
                </div>
              </div>

              {/* Technical Attributes Checklist */}
              <div className="py-4 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between text-text-secondary">
                  <span>Stack Orientation:</span>
                  <span className="text-text-primary bg-white/[0.04] px-2 py-0.5 rounded border border-white/[0.08]">
                    Full-Stack AI Systems
                  </span>
                </div>
                <div className="flex items-center justify-between text-text-secondary">
                  <span>Core Paradigms:</span>
                  <span className="text-text-primary">Distributed, Event-Driven</span>
                </div>
                <div className="flex items-center justify-between text-text-secondary">
                  <span>Target Workload:</span>
                  <span className="text-text-primary">Sub-200ms LLM Inference</span>
                </div>
                <div className="flex items-center justify-between text-text-secondary">
                  <span>Verification:</span>
                  <span className="text-emerald-400 inline-flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Ready for Production
                  </span>
                </div>
              </div>

              {/* Live Metric Counters */}
              <div className="grid grid-cols-2 gap-2.5 pt-4 border-t border-obsidian-border">
                {about.metrics.slice(0, 4).map((metric, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-obsidian-void/70 border border-obsidian-border"
                  >
                    <div className="text-lg font-bold font-mono text-white tracking-tight">
                      {metric.value}
                    </div>
                    <div className="text-[10px] text-text-muted uppercase tracking-wider mt-0.5">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Terminal Code Snippet Preview */}
              <div className="mt-4 p-3 rounded-lg bg-black/60 border border-white/[0.05] font-mono text-[11px] text-text-secondary space-y-1">
                <div className="text-text-muted flex items-center justify-between text-[10px]">
                  <span>// runtime_verification.py</span>
                  <span className="text-emerald-400">STATUS: OK</span>
                </div>
                <div className="text-cobalt-400">
                  <span className="text-neural-400">def</span> <span className="text-sky-300">orchestrate_pipeline</span>():
                </div>
                <div className="pl-3 text-text-muted">
                  return await mesh.dispatch(latency_budget="150ms")
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-16 flex justify-center">
          <a
            href="#about"
            className="group flex flex-col items-center gap-2 text-text-muted hover:text-text-primary transition-colors focus:outline-none"
            aria-label="Scroll to about section"
          >
            <span className="text-[11px] font-mono uppercase tracking-widest">Scroll to explore</span>
            <div className="w-5 h-8 rounded-full border border-obsidian-border flex items-start justify-center p-1 group-hover:border-cobalt-500/50">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1 h-2 rounded-full bg-cobalt-400"
              />
            </div>
          </a>
        </div>

      </div>
    </section>
  );
}
