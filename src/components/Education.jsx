import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award, BookOpen } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-obsidian-border">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-12">
          <span className="font-mono text-xs text-cobalt-400 font-semibold tracking-wider">
            05 // ACADEMICS
          </span>
          <div className="h-px flex-1 bg-obsidian-border" />
          <span className="font-mono text-xs text-text-muted uppercase">
            Education & Foundations
          </span>
        </div>

        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            Academic foundations & theoretical computer science.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-text-secondary">
            Rigorous background in algorithmic analysis, mathematical foundations, and distributed computing principles.
          </p>
        </div>

        {/* Education Timeline / Cards */}
        <div className="space-y-8">
          {education.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 sm:p-8 rounded-2xl bg-obsidian-surface border border-obsidian-border hover:border-obsidian-border-hover transition-all duration-300 space-y-6"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.04]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-obsidian-void border border-obsidian-border flex items-center justify-center text-cobalt-400 shrink-0">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-wide">
                      {item.degree}
                    </h3>
                    <div className="font-mono text-sm text-cobalt-400 mt-0.5">
                      {item.institution}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-text-muted self-start sm:self-auto">
                  <span className="flex items-center gap-1.5 bg-obsidian-void px-3 py-1.5 rounded border border-obsidian-border">
                    <Calendar className="w-3.5 h-3.5 text-cobalt-400" />
                    {item.period}
                  </span>
                  <span className="hidden sm:flex items-center gap-1 bg-obsidian-void px-3 py-1.5 rounded border border-obsidian-border">
                    <MapPin className="w-3 h-3" />
                    {item.location}
                  </span>
                </div>
              </div>

              {/* Honors Badge */}
              {item.honors && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono text-xs">
                  <Award className="w-4 h-4 shrink-0" />
                  <span>{item.honors}</span>
                </div>
              )}

              {/* Focus / Specialization */}
              {item.focus && (
                <p className="text-sm text-text-secondary leading-relaxed">
                  {item.focus}
                </p>
              )}

              {/* Coursework Modules */}
              {item.coursework && (
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-3 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-cobalt-400" />
                    <span>Core Academic Modules:</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {item.coursework.map((course) => (
                      <span
                        key={course}
                        className="px-2.5 py-1 rounded bg-white/[0.04] text-text-secondary text-xs font-mono border border-white/[0.06]"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
