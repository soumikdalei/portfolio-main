import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Sparkles, Server, Layout, Database, Cloud, Wrench, CheckCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  Cpu,
  Sparkles,
  Server,
  Layout,
  Database,
  Cloud,
  Wrench,
};

export default function Expertise() {
  const { skills } = portfolioData;
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="skills" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-obsidian-border bg-obsidian-void/50">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-12">
          <span className="font-mono text-xs text-cobalt-400 font-semibold tracking-wider">
            02 // EXPERTISE
          </span>
          <div className="h-px flex-1 bg-obsidian-border" />
          <span className="font-mono text-xs text-text-muted uppercase">
            Technical Matrix
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              Production-verified capabilities across modern systems.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-text-secondary">
              A comprehensive taxonomy of tools, frameworks, and infrastructure utilized in high-throughput enterprise environments. Evaluated on production deployment experience rather than arbitrary percentages.
            </p>
          </div>
          <div className="font-mono text-xs text-text-muted flex items-center gap-2 bg-obsidian-surface px-4 py-2 rounded-lg border border-obsidian-border self-start md:self-auto">
            <span className="w-2 h-2 rounded-full bg-cobalt-500"></span>
            <span>Enterprise Production Ready</span>
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skillGroup, index) => {
            const IconComponent = iconMap[skillGroup.icon] || Cpu;
            return (
              <motion.div
                key={skillGroup.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group relative p-6 rounded-2xl bg-obsidian-surface border border-obsidian-border hover:border-obsidian-border-hover transition-all duration-300 flex flex-col justify-between hover:shadow-xl hover:shadow-cobalt-950/20"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-obsidian-void border border-obsidian-border flex items-center justify-center text-cobalt-400 group-hover:border-cobalt-500/50 group-hover:text-cobalt-300 transition-all">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[11px] text-text-muted">
                      CAT_0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-white tracking-wide mb-2 group-hover:text-cobalt-300 transition-colors">
                    {skillGroup.category}
                  </h3>

                  <p className="text-xs text-text-secondary leading-relaxed mb-6">
                    {skillGroup.description}
                  </p>
                </div>

                {/* Technical Badges List */}
                <div>
                  <div className="h-px w-full bg-white/[0.04] mb-4" />
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-obsidian-void/90 border border-obsidian-border/80 text-text-secondary hover:text-white hover:border-cobalt-500/40 text-xs font-mono transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
