import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export default function Philosophy() {
  const { about } = portfolioData;

  return (
    <section id="thesis" className="relative py-32 px-6 sm:px-10 bg-atelier-paper text-atelier-paper-text overflow-hidden">
      
      {/* Schematic grid for paper surface */}
      <div className="absolute inset-0 bg-schematic-grid-light pointer-events-none opacity-40" />

      <div className="max-w-[1400px] mx-auto relative z-10 space-y-20">
        
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-atelier-paper-border font-mono text-xs uppercase tracking-technical-wide text-atelier-paper-secondary">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-atelier-signal" />
            <span className="font-semibold text-atelier-paper-text">01 // PHILOSOPHY & THESIS</span>
          </div>
          <div>
            <span>SPECIFICATION // REDUCTION_OF_ENTROPY</span>
          </div>
        </div>

        {/* Monumental Editorial Headline */}
        <div className="max-w-5xl space-y-6">
          <span className="font-mono text-xs uppercase tracking-technical-wide text-atelier-signal font-semibold">
            [ CORE ENGINEERING AXIOM ]
          </span>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-serif italic text-atelier-paper-text leading-[1.08] tracking-tight">
            "Software architecture is not the accumulation of abstractions. It is the disciplined reduction of entropy."
          </h2>
        </div>

        {/* Editorial Two-Column Broadsheet Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start pt-8 border-t border-atelier-paper-border">
          
          {/* Left Column: Narrative Commentary */}
          <div className="lg:col-span-5 space-y-6 font-sans">
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-atelier-paper-text">
              Engineering for deterministic reliability in probabilistic paradigms.
            </h3>
            <div className="space-y-4 text-sm sm:text-base text-atelier-paper-secondary leading-relaxed font-normal">
              {about.narrative.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Technical Metrics Strip */}
            <div className="pt-6 grid grid-cols-2 gap-4 font-mono text-xs">
              {about.metrics.map((m, idx) => (
                <div key={idx} className="p-4 bg-atelier-paper-surface border border-atelier-paper-border">
                  <div className="text-2xl font-bold text-atelier-paper-text">{m.value}</div>
                  <div className="text-[10px] text-atelier-paper-muted uppercase tracking-wider mt-1">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: 4 System Axioms Matrix */}
          <div className="lg:col-span-7 space-y-4 font-mono">
            <span className="text-xs uppercase tracking-technical-wide text-atelier-paper-muted block mb-4">
              // OPERATIONAL AXIOMS & SYSTEM CAPABILITIES
            </span>

            <div className="space-y-4">
              {about.pillars.map((pillar) => (
                <div
                  key={pillar.id}
                  className="group p-6 bg-white border border-atelier-paper-border hover:border-atelier-signal transition-all duration-200"
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <span className="text-xs text-atelier-signal font-bold">
                      AXIOM_{pillar.id}
                    </span>
                    <span className="text-[10px] text-atelier-paper-muted uppercase">
                      VERIFIED PRODUCTION
                    </span>
                  </div>
                  <h4 className="text-lg font-bold font-sans text-atelier-paper-text group-hover:text-atelier-signal transition-colors">
                    {pillar.title}
                  </h4>
                  <p className="mt-2 text-xs font-sans text-atelier-paper-secondary leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
