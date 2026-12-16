import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import ArchitectureDiagram from './ArchitectureDiagram';
import Magnetic from './Magnetic';
import { fadeUpVariant } from '../utils/motion';

const filterTabs = [
  { id: 'all', label: 'All Projects' },
  { id: 'genai', label: 'GenAI & RAG' },
  { id: 'vision', label: 'Computer Vision' },
  { id: 'fullstack', label: 'Full-Stack' },
];

const matchesFilter = (project, filterId) => {
  if (filterId === 'all') return true;
  const cat = project.category.toLowerCase();
  if (filterId === 'genai') return cat.includes('genai') || cat.includes('rag') || cat.includes('llm');
  if (filterId === 'vision') return cat.includes('vision') || cat.includes('deep learning');
  if (filterId === 'fullstack') return cat.includes('full-stack') || cat.includes('mern');
  return true;
};

export default function NexusCaseStudies() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleProjects = projects.filter((p) => matchesFilter(p, activeFilter));

  return (
    <section id="works" className="relative py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-10 bg-nexus-carbon text-nexus-white border-t border-nexus-border overflow-hidden">
      <div className="absolute inset-0 bg-schematic-grid pointer-events-none opacity-20" />
      <div className="absolute top-1/4 right-10 w-[460px] h-[460px] bg-nexus-cobalt/[0.035] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto relative z-10 space-y-14">
        
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-nexus-border font-mono text-xs uppercase tracking-technical-wide text-nexus-muted">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-nexus-lime" />
            <span className="font-bold text-nexus-white">04 — Selected Case Studies</span>
          </div>
          <div>
            <span>Architecture &amp; Implementation Specs</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <span className="font-mono text-xs uppercase tracking-technical-wide text-nexus-lime font-semibold">
              Engineering Case Studies
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-display-tight text-nexus-white leading-tight">
              Selected AI &amp; Full-Stack Projects.
            </h2>
            <p className="text-sm sm:text-base text-nexus-warm leading-relaxed font-normal max-w-2xl font-sans">
              Featured projects including Ask Sampatti Chatbot and SAMADHAN alongside FinPilot AI, explainable image forensics, EfficientNetB0 classification, and MERN applications.
            </p>
          </div>

          {/* Animated Category Filter Pills */}
          <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-nexus-surface border border-nexus-border font-mono text-[11px] self-start lg:self-auto">
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative px-3.5 py-2 rounded-lg transition-colors ${
                    isActive ? 'text-nexus-ink font-bold' : 'text-nexus-muted hover:text-nexus-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 bg-nexus-lime rounded-lg"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="popLayout">
          <div className="space-y-14">
            {visibleProjects.map((project, index) => {
              const isReversed = index % 2 === 1;
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial="hidden"
                  whileInView="visible"
                  exit={{ opacity: 0, scale: 0.98 }}
                  viewport={{ once: true, margin: '-80px' }}
                  variants={fadeUpVariant}
                  className="group relative p-6 sm:p-10 bg-nexus-surface border border-nexus-border hover:border-nexus-border-hover transition-colors duration-300 rounded-2xl shadow-2xl"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-nexus-border font-mono text-xs text-nexus-muted">
                    <div className="flex items-center gap-2.5">
                      <span className="text-nexus-lime font-bold">0{index + 1}</span>
                      <span className="text-nexus-border">/</span>
                      <span className="uppercase tracking-wider text-nexus-white">{project.category}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      {project.featured && (
                        <span className="px-2.5 py-0.5 bg-nexus-lime/10 border border-nexus-lime/30 text-nexus-lime text-[10px] font-bold uppercase rounded">
                          Featured Architecture
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 pt-8 items-start">
                    
                    <div className={`lg:col-span-7 space-y-6 ${isReversed ? 'lg:order-2' : ''}`}>
                      <div>
                        <h3 className="text-2xl sm:text-4xl font-bold font-sans text-nexus-white tracking-tight group-hover:text-nexus-lime transition-colors duration-200">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm sm:text-base text-nexus-warm font-normal leading-relaxed font-sans">
                          {project.tagline}
                        </p>
                      </div>

                      <div className="space-y-4 p-5 bg-nexus-elevated border border-nexus-border rounded-xl">
                        <div>
                          <span className="font-mono text-[10px] text-rose-400 font-bold uppercase tracking-wider block mb-1">
                            Engineering Challenge
                          </span>
                          <p className="text-nexus-white font-sans text-xs sm:text-sm leading-relaxed">
                            {project.problem}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-white/[0.06]">
                          <span className="font-mono text-[10px] text-nexus-lime font-bold uppercase tracking-wider block mb-1">
                            Architectural Approach
                          </span>
                          <p className="text-nexus-white font-sans text-xs sm:text-sm leading-relaxed">
                            {project.solution}
                          </p>
                        </div>
                      </div>

                      {project.metrics && (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 font-mono text-xs">
                          {Object.entries(project.metrics).map(([key, val]) => (
                            <div key={key} className="p-3 bg-nexus-elevated border border-nexus-border text-center rounded-lg">
                              <div className="text-xs sm:text-base font-bold text-nexus-lime truncate">{val}</div>
                              <div className="text-[10px] text-nexus-muted uppercase mt-0.5 truncate">{key}</div>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 bg-nexus-ink border border-nexus-border text-nexus-warm text-xs font-mono rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="pt-3 flex flex-wrap items-center gap-4 font-mono text-xs">
                        <Magnetic strength={0.2}>
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-2 px-5 py-3 bg-nexus-lime hover:bg-nexus-white text-nexus-ink font-bold uppercase tracking-wider transition-colors duration-200 shadow-[0_0_20px_rgb(var(--nx-accent)/0.22)] rounded-lg"
                          >
                            <span>Case Study</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </button>
                        </Magnetic>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-3 bg-nexus-elevated hover:bg-nexus-ink border border-nexus-border text-nexus-white uppercase tracking-wider transition-colors duration-200 rounded-lg"
                          >
                            <Github className="w-4 h-4 text-nexus-lime" />
                            <span>Source</span>
                          </a>
                        )}

                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-3 text-nexus-muted hover:text-nexus-white uppercase tracking-wider transition-colors duration-200"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Demo</span>
                          </a>
                        )}
                      </div>
                    </div>

                    <div className={`lg:col-span-5 ${isReversed ? 'lg:order-1' : ''}`}>
                      <ArchitectureDiagram
                        projectId={project.id}
                        onInspect={() => setSelectedProject(project)}
                      />
                    </div>

                  </div>
                </motion.article>
              );
            })}
          </div>
        </AnimatePresence>

      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
