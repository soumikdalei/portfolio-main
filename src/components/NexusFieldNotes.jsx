import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Calendar, Clock, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function NexusFieldNotes() {
  const { fieldNotes } = portfolioData;

  return (
    <section id="notes" className="relative py-32 px-6 sm:px-10 bg-nexus-carbon text-nexus-white border-t border-nexus-border overflow-hidden">
      
      {/* Background Spatial Grid */}
      <div className="absolute inset-0 bg-schematic-grid pointer-events-none opacity-20" />

      <div className="max-w-[1440px] mx-auto relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-nexus-border font-mono text-xs uppercase tracking-technical-wide text-nexus-muted">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-nexus-lime" />
            <span className="font-bold text-nexus-white">04 // FIELD NOTES & ENGINEERING JOURNAL</span>
          </div>
          <div>
            <span>PUBLICATIONS // ARCHITECTURAL_REASONING</span>
          </div>
        </div>

        {/* Section Headline */}
        <div className="max-w-4xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-technical-wide text-nexus-lime font-bold">
            [ EMPIRICAL OBSERVATIONS & LESSONS LEARNED ]
          </span>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-display-tight text-nexus-white uppercase leading-tight">
            Engineering Field Notes.
          </h2>
          <p className="text-sm sm:text-base text-nexus-muted leading-relaxed font-normal max-w-2xl font-sans">
            Technical observations, architecture decisions, and lessons learned from deploying real-world AI systems and concurrent infrastructure under load.
          </p>
        </div>

        {/* Field Notes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {fieldNotes.map((note, index) => (
            <article
              key={note.id}
              className="p-8 bg-nexus-surface border border-nexus-border hover:border-nexus-border-hover transition-all duration-300 rounded-2xl flex flex-col justify-between space-y-6 group shadow-xl hover:shadow-[0_0_30px_rgba(197,243,106,0.08)]"
            >
              <div className="space-y-4">
                
                {/* Meta Header */}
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

                <p className="text-xs sm:text-sm font-sans text-nexus-muted leading-relaxed">
                  {note.summary}
                </p>

                {/* Takeaways Checklist */}
                <div className="space-y-2 pt-2">
                  <span className="text-[10px] font-mono uppercase text-nexus-muted tracking-wider block">
                    Core Insights:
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

              {/* Card Footer */}
              <div className="pt-4 border-t border-nexus-border font-mono text-xs text-nexus-lime flex items-center justify-between group-hover:underline">
                <span>Field Note #0{index + 1}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
