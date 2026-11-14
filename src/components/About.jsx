import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, BrainCircuit, Network, Layers, Sparkles, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  '01': BrainCircuit,
  '02': Sparkles,
  '03': Network,
  '04': Layers,
};

export default function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-obsidian-border">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Index Marker */}
        <div className="flex items-center gap-3 mb-12">
          <span className="font-mono text-xs text-cobalt-400 font-semibold tracking-wider">
            01 // PROFILE
          </span>
          <div className="h-px flex-1 bg-obsidian-border" />
          <span className="font-mono text-xs text-text-muted uppercase">
            Engineering Narrative
          </span>
        </div>

        {/* Section Title */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            Architecting deterministic systems for an unpredictable world.
          </h2>
          <p className="mt-4 text-lg text-text-secondary">
            {about.headline}
          </p>
        </div>

        {/* Dual-Column Narrative Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Editorial Philosophy & Story */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-5 text-text-secondary text-base leading-relaxed">
              {about.narrative.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Philosophy Callout Card */}
            <div className="p-6 rounded-xl bg-obsidian-surface border border-obsidian-border relative overflow-hidden">
              <div className="absolute top-0 left-0 h-full w-1 bg-gradient-to-b from-cobalt-500 to-neural-500" />
              <div className="flex items-center gap-2 font-mono text-xs text-cobalt-400 uppercase tracking-wider mb-2">
                <Terminal className="w-3.5 h-3.5" />
                <span>Core Engineering Thesis</span>
              </div>
              <p className="text-text-primary font-mono text-sm leading-relaxed">
                "{about.philosophy}"
              </p>
            </div>

            {/* Verification Principles Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs font-mono text-text-secondary">
                <CheckCircle2 className="w-4 h-4 text-cobalt-400 shrink-0" />
                <span>Zero Trust Architecture</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-text-secondary">
                <CheckCircle2 className="w-4 h-4 text-cobalt-400 shrink-0" />
                <span>Evaluator-Driven LLMs</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-text-secondary">
                <CheckCircle2 className="w-4 h-4 text-cobalt-400 shrink-0" />
                <span>Deterministic State Machines</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-text-secondary">
                <CheckCircle2 className="w-4 h-4 text-cobalt-400 shrink-0" />
                <span>Empirical Benchmarking</span>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Core Pillars Matrix */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {about.pillars.map((pillar) => {
              const IconComponent = iconMap[pillar.id] || BrainCircuit;
              return (
                <div
                  key={pillar.id}
                  className="group p-6 rounded-2xl bg-obsidian-surface hover:bg-obsidian-elevated border border-obsidian-border hover:border-obsidian-border-hover transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-lg bg-obsidian-void border border-obsidian-border flex items-center justify-center text-cobalt-400 group-hover:border-cobalt-500/40 group-hover:text-cobalt-300 transition-colors">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs text-text-muted">
                        {pillar.id}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-white tracking-wide mb-2 group-hover:text-cobalt-300 transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-white/[0.04] flex items-center gap-1.5 text-[11px] font-mono text-text-muted group-hover:text-cobalt-400 transition-colors">
                    <span>Explore domain</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
