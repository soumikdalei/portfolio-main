import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Terminal, ArrowUpRight, Cpu, Layers, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-obsidian-border bg-obsidian-void/70">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-12">
          <span className="font-mono text-xs text-cobalt-400 font-semibold tracking-wider">
            04 // PROJECTS
          </span>
          <div className="h-px flex-1 bg-obsidian-border" />
          <span className="font-mono text-xs text-text-muted uppercase">
            Flagship Engineering
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              Selected Systems & Intelligent Applications.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-text-secondary">
              Deep-dive case studies covering applied AI, LLM orchestration, multimodal document intelligence, and high-performance databases.
            </p>
          </div>
          <span className="font-mono text-xs text-text-muted bg-obsidian-surface px-4 py-2 rounded-lg border border-obsidian-border self-start md:self-auto">
            {projects.length} System Architectures
          </span>
        </div>

        {/* Projects Showcase: Asymmetric Editorial Case Studies */}
        <div className="space-y-16">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="group relative rounded-3xl bg-obsidian-surface border border-obsidian-border hover:border-obsidian-border-hover transition-all duration-300 overflow-hidden shadow-2xl hover:shadow-[0_0_40px_rgba(59,130,246,0.1)]"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 p-6 sm:p-10 items-center ${isEven ? '' : 'lg:flex-row-reverse'}`}>
                  
                  {/* Left (or Right) Column: Narrative Details */}
                  <div className={`lg:col-span-7 space-y-6 ${isEven ? '' : 'lg:order-2'}`}>
                    
                    {/* Category & Badge */}
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded-full bg-cobalt-500/10 border border-cobalt-500/20 text-cobalt-400 font-mono text-xs">
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="px-2.5 py-0.5 rounded-full bg-neural-500/10 border border-neural-500/20 text-neural-400 font-mono text-[11px] flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          Featured System
                        </span>
                      )}
                    </div>

                    {/* Title & Tagline */}
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight group-hover:text-cobalt-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base text-text-secondary leading-relaxed">
                        {project.tagline}
                      </p>
                    </div>

                    {/* Problem / Solution Snapshot */}
                    <div className="space-y-3 p-4 rounded-xl bg-obsidian-void/70 border border-obsidian-border font-mono text-xs">
                      <div>
                        <span className="text-rose-400 font-semibold uppercase tracking-wider text-[10px]">Challenge:</span>
                        <p className="text-text-secondary mt-0.5 font-sans text-xs sm:text-sm">
                          {project.problem}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-white/[0.04]">
                        <span className="text-emerald-400 font-semibold uppercase tracking-wider text-[10px]">Architectural Solution:</span>
                        <p className="text-text-secondary mt-0.5 font-sans text-xs sm:text-sm">
                          {project.solution}
                        </p>
                      </div>
                    </div>

                    {/* Metrics Bar */}
                    {project.metrics && (
                      <div className="flex flex-wrap items-center gap-4 py-1">
                        {Object.entries(project.metrics).map(([key, val]) => (
                          <div key={key} className="flex items-center gap-2 bg-obsidian-void px-3 py-1.5 rounded-lg border border-obsidian-border font-mono text-xs">
                            <span className="text-text-muted capitalize">{key}:</span>
                            <span className="text-white font-bold">{val}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Stack Pills */}
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded bg-white/[0.04] border border-white/[0.06] text-text-secondary text-xs font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cobalt-600 hover:bg-cobalt-500 text-white text-xs font-medium tracking-wide transition-all shadow-[0_0_20px_rgba(37,99,235,0.25)]"
                      >
                        <span>Inspect Case Study</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-obsidian-void hover:bg-obsidian-elevated border border-obsidian-border text-text-primary text-xs font-mono transition-colors"
                        >
                          <Github className="w-4 h-4 text-cobalt-400" />
                          <span>Source Code</span>
                        </a>
                      )}

                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-text-secondary hover:text-white text-xs font-mono transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>

                  </div>

                  {/* Right (or Left) Column: Interactive Terminal Mockup Preview */}
                  <div className={`lg:col-span-5 ${isEven ? '' : 'lg:order-1'}`}>
                    <div className="relative rounded-2xl bg-obsidian-void border border-obsidian-border p-4 sm:p-6 shadow-inner font-mono text-xs overflow-hidden group-hover:border-cobalt-500/40 transition-colors">
                      
                      {/* Browser / Terminal Header */}
                      <div className="flex items-center justify-between pb-4 border-b border-white/[0.06] mb-4">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                        </div>
                        <span className="text-[10px] text-text-muted">
                          sys_telemetry // {project.id}.log
                        </span>
                      </div>

                      {/* Mockup Terminal Output */}
                      <div className="space-y-2 text-[11px] leading-relaxed">
                        <div className="text-text-muted">
                          $ <span className="text-cobalt-400">deploy</span> --target=production --profile=resilient
                        </div>
                        <div className="text-emerald-400">
                          ✔ Mesh nodes initialized: 12 clusters active
                        </div>
                        <div className="text-text-secondary">
                          ✔ Consensus protocol verified [Raft/Paxos OK]
                        </div>
                        <div className="text-text-secondary">
                          ✔ P99 Latency SLA established: 8.4ms
                        </div>
                        <div className="pt-2 text-neural-400">
                          $ query_stream --monitor=realtime
                        </div>
                        <div className="p-3 rounded bg-black/50 border border-white/[0.04] text-[10px] text-text-muted">
                          {`{ "status": 200, "verified": true, "engine": "${project.title.split(' ')[0]}" }`}
                        </div>
                      </div>

                      {/* Visual Click Overlay */}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="mt-6 w-full py-2 rounded-lg bg-obsidian-surface hover:bg-obsidian-elevated border border-obsidian-border text-center text-xs font-mono text-cobalt-400 transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Terminal className="w-3.5 h-3.5" />
                        <span>View Technical Architecture Deep-Dive</span>
                      </button>

                    </div>
                  </div>

                </div>
              </motion.article>
            );
          })}
        </div>

      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
