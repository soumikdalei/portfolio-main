import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { fadeUpVariant } from '../utils/motion';

export default function NexusPhilosophy() {
  const { about } = portfolioData;

  return (
    <section id="thesis" className="relative py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-10 atmospheric-paper text-nexus-paper-text overflow-hidden">
      <div className="absolute inset-0 bg-schematic-grid-light pointer-events-none opacity-35" />

      <div className="max-w-[1440px] mx-auto relative z-10 space-y-12 sm:space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-nexus-paper-border font-mono text-xs uppercase tracking-technical-wide text-nexus-paper-secondary">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-nexus-paper-text" />
            <span className="font-bold text-nexus-paper-text">01 — Engineering Philosophy</span>
          </div>
          <div>
            <span>Principles &amp; Architecture</span>
          </div>
        </div>

        {/* Monumental Editorial Headline */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUpVariant}
          className="max-w-5xl space-y-4 sm:space-y-5"
        >
          <span className="font-mono text-xs uppercase tracking-technical-wide text-nexus-paper-secondary font-semibold block">
            Core Thesis
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif italic text-nexus-paper-text leading-[1.08] tracking-tight">
            &ldquo;Great software architecture is not the accumulation of abstractions. It is the disciplined reduction of entropy.&rdquo;
          </h2>
        </motion.div>

        {/* Two-Column Broadsheet Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pt-8 border-t border-nexus-paper-border">
          
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUpVariant}
            className="lg:col-span-5 space-y-6 font-sans"
          >
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-nexus-paper-text">
              {about.headline}
            </h3>
            <div className="space-y-4 text-sm sm:text-base text-nexus-paper-secondary leading-relaxed font-normal">
              {about.narrative.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="pt-4 grid grid-cols-2 gap-4 font-mono text-xs">
              {about.metrics.map((m, idx) => (
                <div key={idx} className="p-4 bg-nexus-paper-surface border border-nexus-paper-border rounded-xl">
                  <div className="text-2xl sm:text-3xl font-bold text-nexus-paper-text font-sans">{m.value}</div>
                  <div className="text-[10px] text-nexus-paper-muted uppercase tracking-wider mt-1">{m.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="lg:col-span-7 space-y-4 font-mono">
            <span className="text-xs uppercase tracking-technical-wide text-nexus-paper-muted block mb-3">
              Engineering Pillars
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {about.pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.id}
                  custom={idx}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-40px' }}
                  variants={fadeUpVariant}
                  className="group p-6 bg-white border border-nexus-paper-border hover:border-nexus-paper-text transition-all duration-200 rounded-xl shadow-sm hover:shadow-md flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-nexus-paper-text font-bold">
                        {pillar.id}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-nexus-paper-text/30 group-hover:bg-nexus-paper-text transition-colors" />
                    </div>
                    <h4 className="text-lg font-bold font-sans text-nexus-paper-text">
                      {pillar.title}
                    </h4>
                    <p className="mt-2 text-xs font-sans text-nexus-paper-secondary leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
