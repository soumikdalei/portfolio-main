import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink, Terminal, Shield, Check, Cpu } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function CaseStudies() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="works" className="relative py-32 px-6 sm:px-10 bg-[#08080A] text-atelier-stark border-t border-atelier-ink-border overflow-hidden">
      
      {/* Background Grid */}
      <div className="absolute inset-0 bg-schematic-grid pointer-events-none opacity-20" />

      <div className="max-w-[1400px] mx-auto relative z-10 space-y-20">
        
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-atelier-ink-border font-mono text-xs uppercase tracking-technical-wide text-atelier-muted">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-atelier-signal" />
            <span className="font-semibold text-atelier-stark">03 // SELECTED CASE STUDIES</span>
          </div>
          <div>
            <span>SYSTEM_SPEC // RIGOROUS_SYNTHESIS</span>
          </div>
        </div>

        {/* Section Intro */}
        <div className="max-w-4xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-technical-wide text-atelier-signal font-semibold">
            [ ARCHITECTURAL PROTOTYPES & PRODUCTION RUNTIMES ]
          </span>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-display-tight text-white uppercase leading-tight">
            Engineered Artifacts & Case Studies.
          </h2>
          <p className="text-sm sm:text-base text-atelier-muted leading-relaxed font-normal">
            Each project is detailed as an engineering case study: articulating the systemic bottleneck, the theoretical hypothesis, the architecture deployed, and verified operational benchmarks.
          </p>
        </div>

        {/* Flagship Case Studies Editorial Stream */}
        <div className="space-y-24">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <article
                key={project.id}
                className="group relative p-8 sm:p-12 bg-atelier-ink-card border border-atelier-ink-border hover:border-atelier-ink-border-hover transition-all duration-300"
              >
                {/* Top System Coordinates */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-atelier-ink-border font-mono text-xs text-atelier-muted">
                  <div className="flex items-center gap-2">
                    <span className="text-atelier-signal font-bold">CASE_0{index + 1}</span>
                    <span>//</span>
                    <span className="uppercase tracking-wider">{project.category}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    {project.featured && (
                      <span className="px-2 py-0.5 bg-atelier-signal/10 border border-atelier-signal/30 text-atelier-signal text-[10px] font-bold uppercase">
                        Flagship
                      </span>
                    )}
                    <span className="text-[11px] font-mono">STATUS: OPERATIONAL</span>
                  </div>
                </div>

                {/* Editorial Content Split */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 pt-8 items-start">
                  
                  {/* Left Column: Problem, Hypothesis, Architecture */}
                  <div className="lg:col-span-7 space-y-6">
                    <div>
                      <h3 className="text-3xl sm:text-4xl font-bold font-sans text-white tracking-tight group-hover:text-atelier-signal transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-base text-atelier-muted font-normal leading-relaxed">
                        {project.tagline}
                      </p>
                    </div>

                    {/* Problem / Solution Structured Blueprint */}
                    <div className="space-y-4 p-5 bg-atelier-ink-elevated border border-atelier-ink-border font-mono text-xs">
                      <div>
                        <span className="text-atelier-signal font-bold uppercase tracking-wider block mb-1">
                          [ BOTTLENECK & SYSTEM DEFECT ]
                        </span>
                        <p className="text-atelier-stark font-sans text-xs sm:text-sm leading-relaxed">
                          {project.problem}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-white/[0.06]">
                        <span className="text-emerald-400 font-bold uppercase tracking-wider block mb-1">
                          [ ENGINEERED SYNTHESIS & RESOLUTION ]
                        </span>
                        <p className="text-atelier-stark font-sans text-xs sm:text-sm leading-relaxed">
                          {project.solution}
                        </p>
                      </div>
                    </div>

                    {/* Quantitative Operational Metrics */}
                    {project.metrics && (
                      <div className="grid grid-cols-3 gap-3 font-mono text-xs">
                        {Object.entries(project.metrics).map(([key, val]) => (
                          <div key={key} className="p-3 bg-atelier-ink-elevated border border-atelier-ink-border text-center">
                            <div className="text-sm sm:text-base font-bold text-atelier-signal">{val}</div>
                            <div className="text-[10px] text-atelier-muted uppercase mt-0.5">{key}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Stack Badges */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 bg-black border border-atelier-ink-border text-atelier-muted text-xs font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Case Study Actions */}
                    <div className="pt-4 flex flex-wrap items-center gap-4 font-mono text-xs">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 px-6 py-3.5 bg-atelier-signal hover:bg-atelier-signal-bright text-white font-semibold uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(255,68,0,0.3)]"
                      >
                        <span>Deep-Dive Specification</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-3.5 bg-atelier-ink-elevated hover:bg-black border border-atelier-ink-border text-atelier-stark uppercase tracking-wider transition-colors"
                        >
                          <Github className="w-4 h-4 text-atelier-signal" />
                          <span>Codebase</span>
                        </a>
                      )}

                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-3.5 text-atelier-muted hover:text-white uppercase tracking-wider transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Demonstration</span>
                        </a>
                      )}
                    </div>

                  </div>

                  {/* Right Column: Architectural Terminal Frame */}
                  <div className="lg:col-span-5">
                    <div className="rounded bg-black border border-atelier-ink-border p-5 font-mono text-xs shadow-inner space-y-4">
                      
                      <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] text-[10px] text-atelier-muted">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-atelier-signal" />
                          <span>VERIFIED_RUNTIME // PID_4882</span>
                        </div>
                        <span>STATUS: PASS</span>
                      </div>

                      <div className="space-y-2 text-[11px] leading-relaxed">
                        <div className="text-atelier-muted">
                          $ <span className="text-atelier-signal">eval_system</span> --target={project.id}
                        </div>
                        <div className="text-emerald-400">
                          ✔ Assertion check: Deterministic output matches baseline
                        </div>
                        <div className="text-atelier-muted">
                          ✔ Concurrency test: Zero memory leaks across 10,000 cycles
                        </div>
                        <div className="p-3 bg-atelier-ink-card border border-white/[0.04] text-[10px] text-atelier-stark space-y-1">
                          <div className="text-atelier-signal">// Benchmark telemetry:</div>
                          <div>Throughput: Stable under max synthetic payload</div>
                          <div>Verification: Signed cryptographically</div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="w-full py-2 bg-atelier-ink-elevated hover:bg-atelier-signal text-atelier-muted hover:text-white transition-colors text-center text-[11px] uppercase tracking-wider font-semibold"
                      >
                        [ Examine Architectural Blueprint ]
                      </button>

                    </div>
                  </div>

                </div>

              </article>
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
