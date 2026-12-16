import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { fadeUpVariant } from '../utils/motion';

export default function NexusFieldNotes() {
  const { fieldNotes } = portfolioData;

  return (
    <section id="notes" className="relative py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-10 bg-nexus-carbon text-nexus-white border-t border-nexus-border overflow-hidden">
      <div className="absolute inset-0 bg-schematic-grid pointer-events-none opacity-20" />

      <div className="max-w-[1440px] mx-auto relative z-10 space-y-14">
        
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-nexus-border font-mono text-xs uppercase tracking-technical-wide text-nexus-muted">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-nexus-lime" />
            <span className="font-bold text-nexus-white">05 — System Architecture Notes</span>
          </div>
          <div>
            <span>Engineering Decisions &amp; Trade-Offs</span>
          </div>
        </div>

        {/* Section Headline */}
        <div className="max-w-4xl space-y-3">
          <span className="font-mono text-xs uppercase tracking-technical-wide text-nexus-lime font-semibold">
            Technical Breakdowns
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-display-tight text-nexus-white leading-tight">
            Architectural choices behind the builds.
          </h2>
          <p className="text-sm sm:text-base text-nexus-warm leading-relaxed font-normal max-w-2xl font-sans">
            How schema validation, explainable computer vision preprocessing, and database compound indexing were applied across key projects.
          </p>
        </div>

        {/* Field Notes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {fieldNotes.map((note, index) => (
            <motion.article
              key={note.id}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={fadeUpVariant}
              className="p-7 bg-nexus-surface border border-nexus-border hover:border-nexus-border-hover transition-colors duration-300 rounded-2xl flex flex-col justify-between space-y-6 group shadow-xl"
            >
              <div className="space-y-4">
                
                <div className="flex items-center justify-between text-xs font-mono text-nexus-muted pb-3 border-b border-nexus-border">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-nexus-lime" />
                    <span>{note.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3" />
                    <span>{note.readTime}</span>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded bg-nexus-elevated border border-nexus-border text-[10px] font-mono text-nexus-lime uppercase tracking-wider inline-block">
                  {note.topic}
                </span>

                <h3 className="text-xl font-bold font-sans text-nexus-white group-hover:text-nexus-lime transition-colors duration-200 leading-snug">
                  {note.title}
                </h3>

                <p className="text-xs sm:text-sm font-sans text-nexus-warm leading-relaxed">
                  {note.summary}
                </p>

                <div className="space-y-2 pt-2">
                  <span className="text-[10px] font-mono uppercase text-nexus-muted tracking-wider block">
                    Key Takeaways
                  </span>
                  <ul className="space-y-2">
                    {note.takeaways.map((takeaway, tIdx) => (
                      <li key={tIdx} className="flex items-start gap-2 text-xs font-sans text-nexus-white">
                        <CheckCircle2 className="w-3.5 h-3.5 text-nexus-lime shrink-0 mt-0.5" />
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              <div className="pt-4 border-t border-nexus-border font-mono text-[11px] text-nexus-muted flex items-center justify-between">
                <span>Note 0{index + 1}</span>
                <span className="text-nexus-lime">Engineering Spec</span>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
