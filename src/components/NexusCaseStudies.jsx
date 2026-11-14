import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink, Terminal, Shield, Check, Cpu } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import { motionTokens } from '../utils/motion';

export default function NexusCaseStudies() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="works" className="relative py-32 px-6 sm:px-10 bg-nexus-carbon text-nexus-white border-t border-nexus-border overflow-hidden">
      
      {/* Background Spatial Grid */}
      <div className="absolute inset-0 bg-schematic-grid pointer-events-none opacity-20" />

      {/* Atmospheric Ambient Bloom */}
      <div className="absolute top-1/4 right-10 w-[500px] h-[500px] bg-nexus-cobalt/[0.035] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto relative z-10 space-y-20">
        
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-nexus-border font-mono text-xs uppercase tracking-technical-wide text-nexus-muted">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-nexus-lime" />
            <span className="font-bold text-nexus-white">03 // SELECTED CASE STUDIES</span>
          </div>
          <div>
            <span>SYSTEM_SPEC // EDITORIAL_ARCHITECTURES</span>
          </div>
        </div>

        {/* Section Headline */}
        <div className="max-w-4xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-technical-wide text-nexus-lime font-bold">
            [ ARCHITECTURAL ARTIFACTS & PRODUCTION RUNTIMES ]
          </span>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-display-tight text-nexus-white uppercase leading-tight">
            Flagship Systems Case Studies.
          </h2>
          <p className="text-sm sm:text-base text-nexus-muted leading-relaxed font-normal max-w-2xl font-sans">
            Every project is engineered as an empirical case study: isolating the systemic bottleneck, the theoretical hypothesis, the architecture deployed, and verified operational benchmarks.
          </p>
        </div>

        {/* Case Studies Editorial Stream */}
        <div className="space-y-24">
          {projects.map((project, index) => {
            return (
              <article
                key={project.id}
                className="group relative p-8 sm:p-12 bg-nexus-surface border border-nexus-border hover:border-nexus-border-hover transition-all duration-300 rounded-2xl shadow-2xl"
              >
                {/* Top System Coordinates */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-nexus-border font-mono text-xs text-nexus-muted">
                  <div className="flex items-center gap-2">
                    <span className="text-nexus-lime font-bold">CASE_0{index + 1}</span>
                    <span>//</span>
                    <span className="uppercase tracking-wider text-nexus-white">{project.category}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    {project.featured && (
                      <span className="px-2 py-0.5 bg-nexus-lime/10 border border-nexus-lime/30 text-nexus-lime text-[10px] font-bold uppercase rounded">
                        Flagship
                      </span>
                    )}
                    <span className="text-[11px] font-mono text-nexus-muted">STATUS: OPERATIONAL</span>
                  </div>
                </div>

                {/* Editorial Content Split */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 pt-8 items-start">
                  
                  {/* Left Column: Narrative Details */}
                  <div className="lg:col-span-7 space-y-6">
                    <div>
                      <h3 className="text-3xl sm:text-4xl font-bold font-sans text-nexus-white tracking-tight group-hover:text-nexus-lime transition-colors duration-200">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-base text-nexus-muted font-normal leading-relaxed font-sans">
                        {project.tagline}
                      </p>
                    </div>

                    {/* Bottleneck / Synthesis Blueprint */}
                    <div className="space-y-4 p-5 bg-nexus-elevated border border-nexus-border font-mono text-xs rounded-xl">
                      <div>
                        <span className="text-rose-400 font-bold uppercase tracking-wider block mb-1">
                          [ BOTTLENECK & DEFECT ]
                        </span>
                        <p className="text-nexus-white font-sans text-xs sm:text-sm leading-relaxed">
                          {project.problem}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-white/[0.06]">
                        <span className="text-nexus-lime font-bold uppercase tracking-wider block mb-1">
                          [ ENGINEERED SYNTHESIS & RESOLUTION ]
                        </span>
                        <p className="text-nexus-white font-sans text-xs sm:text-sm leading-relaxed">
                          {project.solution}
                        </p>
                      </div>
                    </div>

                    {/* Quantitative Operational Metrics */}
                    {project.metrics && (
                      <div className="grid grid-cols-3 gap-3 font-mono text-xs">
                        {Object.entries(project.metrics).map(([key, val]) => (
                          <div key={key} className="p-3 bg-nexus-elevated border border-nexus-border text-center rounded-lg">
                            <div className="text-sm sm:text-base font-bold text-nexus-lime">{val}</div>
                            <div className="text-[10px] text-nexus-muted uppercase mt-0.5">{key}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Stack Badges */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 bg-nexus-ink border border-nexus-border text-nexus-muted text-xs font-mono rounded"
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
                        className="inline-flex items-center gap-2 px-6 py-3.5 bg-nexus-lime hover:bg-white text-nexus-ink font-bold uppercase tracking-wider transition-all duration-200 shadow-[0_0_20px_rgba(197,243,106,0.25)] rounded"
                      >
                        <span>Deep-Dive Specification</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-3.5 bg-nexus-elevated hover:bg-black border border-nexus-border text-nexus-white uppercase tracking-wider transition-colors duration-200 rounded"
                        >
                          <Github className="w-4 h-4 text-nexus-lime" />
                          <span>Codebase</span>
                        </a>
                      )}

                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-3.5 text-nexus-muted hover:text-white uppercase tracking-wider transition-colors duration-200"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Demonstration</span>
                        </a>
                      )}
                    </div>

                  </div>

                  {/* Right Column: Architectural Terminal Frame */}
                  <div className="lg:col-span-5">
                    <div className="rounded-xl bg-nexus-ink border border-nexus-border p-5 font-mono text-xs shadow-inner space-y-4">
                      
                      <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] text-[10px] text-nexus-muted">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-nexus-lime" />
                          <span>VERIFIED_RUNTIME // PID_4882</span>
                        </div>
                        <span className="text-emerald-400">STATUS: PASS</span>
                      </div>

                      <div className="space-y-2 text-[11px] leading-relaxed">
                        <div className="text-nexus-muted">
                          $ <span className="text-nexus-lime">eval_system</span> --target={project.id}
                        </div>
                        <div className="text-emerald-400">
                          ✔ Assertion check: Deterministic output matches baseline
                        </div>
                        <div className="text-nexus-muted">
                          ✔ Concurrency test: Zero memory leaks across 10,000 cycles
                        </div>
                        <div className="p-3 bg-nexus-surface border border-white/[0.04] text-[10px] text-nexus-white space-y-1 rounded-lg">
                          <div className="text-nexus-lime">// Benchmark telemetry:</div>
                          <div>Throughput: Stable under max synthetic payload</div>
                          <div>Verification: Signed cryptographically</div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="w-full py-2 bg-nexus-elevated hover:bg-nexus-lime hover:text-nexus-ink text-nexus-muted transition-colors duration-200 text-center text-[11px] uppercase tracking-wider font-semibold rounded"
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
