import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export default function NexusLedger() {
  const { experience, education } = portfolioData;

  return (
    <section id="ledger" className="relative py-32 px-6 sm:px-10 atmospheric-paper text-nexus-paper-text border-t border-nexus-paper-border overflow-hidden">
      
      {/* Light Spatial Grid */}
      <div className="absolute inset-0 bg-schematic-grid-light pointer-events-none opacity-40" />

      <div className="max-w-[1440px] mx-auto relative z-10 space-y-20">
        
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-nexus-paper-border font-mono text-xs uppercase tracking-technical-wide text-nexus-paper-secondary">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-nexus-paper-text" />
            <span className="font-bold text-nexus-paper-text">05 // CHRONOLOGICAL LEDGER</span>
          </div>
          <div>
            <span>RECORD // TENURE_&_ACADEMICS</span>
          </div>
        </div>

        {/* Headline */}
        <div className="max-w-4xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-technical-wide text-nexus-paper-secondary font-bold">
            [ OPERATIONAL CADENCE ]
          </span>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-display-tight text-nexus-paper-text uppercase leading-tight">
            Professional Tenure & Academic Foundations.
          </h2>
          <p className="text-sm sm:text-base text-nexus-paper-secondary leading-relaxed font-normal font-sans">
            A chronological ledger of engineering mandates, architectural ownership, and theoretical computer science foundations.
          </p>
        </div>

        {/* Ledger Entries: Professional Experience */}
        <div className="space-y-12">
          <div className="font-mono text-xs uppercase tracking-technical-wide text-nexus-paper-muted pb-2 border-b border-nexus-paper-border">
            // SECTION A: PROFESSIONAL ENGINEERING ROLES
          </div>

          <div className="space-y-8">
            {experience.map((item, idx) => (
              <div
                key={item.id}
                className="p-8 sm:p-10 bg-white border border-nexus-paper-border hover:border-nexus-paper-text transition-all duration-200 rounded-2xl space-y-6 shadow-sm hover:shadow-md"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-nexus-paper-border">
                  <div>
                    <span className="font-mono text-xs text-nexus-paper-text font-bold uppercase block mb-1">
                      ENTRY_0{idx + 1}
                    </span>
                    <h3 className="text-2xl font-bold font-sans text-nexus-paper-text">
                      {item.role}
                    </h3>
                    <div className="font-mono text-sm text-nexus-paper-secondary font-medium mt-0.5">
                      {item.company}
                    </div>
                  </div>

                  <div className="font-mono text-xs text-nexus-paper-muted sm:text-right">
                    <div className="font-bold text-nexus-paper-text">{item.period}</div>
                    <div>{item.location}</div>
                  </div>
                </div>

                <p className="text-sm sm:text-base font-sans text-nexus-paper-secondary leading-relaxed">
                  {item.summary}
                </p>

                {/* Key Technical Contributions */}
                <div className="space-y-2 pt-2">
                  <span className="font-mono text-[10px] uppercase text-nexus-paper-muted tracking-wider block">
                    Core Technical Deliverables:
                  </span>
                  <ul className="space-y-2 font-sans text-xs sm:text-sm text-nexus-paper-secondary">
                    {item.contributions.map((c, cIdx) => (
                      <li key={cIdx} className="flex items-start gap-2.5">
                        <span className="text-nexus-paper-text font-bold font-mono">→</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stack Tags */}
                <div className="flex flex-wrap gap-2 pt-3 border-t border-nexus-paper-border font-mono text-xs">
                  <span className="text-nexus-paper-muted text-[11px] mr-1">Deployed:</span>
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 bg-nexus-paper-surface border border-nexus-paper-border text-nexus-paper-text text-[11px] rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ledger Entries: Education */}
        <div className="space-y-8 pt-8">
          <div className="font-mono text-xs uppercase tracking-technical-wide text-nexus-paper-muted pb-2 border-b border-nexus-paper-border">
            // SECTION B: ACADEMIC CREDENTIALS & FOUNDATIONAL TRAINING
          </div>

          <div className="space-y-6">
            {education.map((item) => (
              <div
                key={item.id}
                className="p-8 sm:p-10 bg-white border border-nexus-paper-border rounded-2xl space-y-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-nexus-paper-border">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold font-sans text-nexus-paper-text">
                      {item.degree}
                    </h3>
                    <div className="font-mono text-sm text-nexus-paper-text font-bold mt-0.5">
                      {item.institution}
                    </div>
                  </div>

                  <div className="font-mono text-xs text-nexus-paper-muted sm:text-right">
                    <div className="font-bold text-nexus-paper-text">{item.period}</div>
                    <div>{item.location}</div>
                  </div>
                </div>

                {item.honors && (
                  <div className="inline-block px-3 py-1 bg-black/5 border border-black/20 text-black font-mono text-xs font-bold uppercase rounded">
                    HONORS: {item.honors}
                  </div>
                )}

                {item.focus && (
                  <p className="text-sm font-sans text-nexus-paper-secondary leading-relaxed">
                    {item.focus}
                  </p>
                )}

                {item.coursework && (
                  <div className="pt-2">
                    <span className="font-mono text-[10px] uppercase text-nexus-paper-muted tracking-wider block mb-2">
                      Academic Modules:
                    </span>
                    <div className="flex flex-wrap gap-2 font-mono text-xs">
                      {item.coursework.map((course) => (
                        <span
                          key={course}
                          className="px-2.5 py-1 bg-nexus-paper-surface border border-nexus-paper-border text-nexus-paper-text text-[11px] rounded"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
