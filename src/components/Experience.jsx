import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle, ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-obsidian-border">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-12">
          <span className="font-mono text-xs text-cobalt-400 font-semibold tracking-wider">
            03 // EXPERIENCE
          </span>
          <div className="h-px flex-1 bg-obsidian-border" />
          <span className="font-mono text-xs text-text-muted uppercase">
            Engineering History
          </span>
        </div>

        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            Track record of building scalable, dependable infrastructure.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-text-secondary">
            A chronological timeline of roles, engineering ownership, and measurable architectural deliverables.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative pl-6 sm:pl-8 border-l border-obsidian-border space-y-12">
          {experience.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              {/* Timeline Node */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-obsidian-void border-2 border-cobalt-500 group-hover:scale-125 group-hover:bg-cobalt-400 transition-all duration-300 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />

              {/* Card Container */}
              <div className="p-6 sm:p-8 rounded-2xl bg-obsidian-surface border border-obsidian-border hover:border-obsidian-border-hover transition-all duration-300 space-y-5">
                
                {/* Header Metadata */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/[0.04]">
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-wide group-hover:text-cobalt-300 transition-colors">
                      {item.role}
                    </h3>
                    <div className="flex items-center gap-2 mt-1 font-mono text-sm text-cobalt-400">
                      <span>{item.company}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-2 text-xs font-mono text-text-muted">
                    <div className="flex items-center gap-1.5 bg-obsidian-void px-2.5 py-1 rounded border border-obsidian-border">
                      <Calendar className="w-3.5 h-3.5 text-cobalt-400" />
                      <span>{item.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3 h-3" />
                      <span>{item.location}</span>
                    </div>
                  </div>
                </div>

                {/* Scope Summary */}
                <p className="text-sm text-text-secondary leading-relaxed">
                  {item.summary}
                </p>

                {/* Key Technical Contributions */}
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-3">
                    Key Technical Contributions:
                  </h4>
                  <ul className="space-y-2.5">
                    {item.contributions.map((contribution, cIdx) => (
                      <li key={cIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-secondary">
                        <CheckCircle className="w-4 h-4 text-cobalt-400 shrink-0 mt-0.5" />
                        <span>{contribution}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stack Tags */}
                <div className="pt-2 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono text-text-muted mr-1">Deployed:</span>
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-white/[0.04] text-text-secondary text-xs font-mono border border-white/[0.06]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
