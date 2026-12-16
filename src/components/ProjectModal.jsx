import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, Terminal, CheckCircle2, Layers, Cpu } from 'lucide-react';
import { modalScaleVariant } from '../utils/motion';

export default function ProjectModal({ project, isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            variants={modalScaleVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative w-full max-w-3xl bg-nexus-surface border border-nexus-border rounded-2xl shadow-2xl p-5 sm:p-8 max-h-[88dvh] overflow-y-auto z-10 space-y-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between pb-4 border-b border-nexus-border">
              <div>
                <span className="font-mono text-xs text-nexus-lime uppercase tracking-wider font-semibold">
                  Case Study // {project.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-nexus-white tracking-tight mt-1">
                  {project.title}
                </h3>
                <p className="text-sm text-nexus-muted mt-1">
                  {project.tagline}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg bg-nexus-ink border border-nexus-border text-nexus-muted hover:text-nexus-white hover:border-nexus-lime transition-colors"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Problem & Solution Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
              <div className="p-4 rounded-xl bg-nexus-ink border border-nexus-border space-y-2">
                <span className="text-xs text-rose-400 font-bold uppercase tracking-wider block">
                  [ System Bottleneck & Defect ]
                </span>
                <p className="text-xs sm:text-sm font-sans text-nexus-white leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-nexus-ink border border-nexus-border space-y-2">
                <span className="text-xs text-nexus-lime font-bold uppercase tracking-wider block">
                  [ Engineered Resolution ]
                </span>
                <p className="text-xs sm:text-sm font-sans text-nexus-white leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Highlights */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-nexus-muted mb-3 flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-nexus-lime" />
                <span>Architecture Highlights & Metrics</span>
              </h4>
              <ul className="space-y-2.5">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-nexus-white">
                    <CheckCircle2 className="w-4 h-4 text-nexus-lime shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Metrics Grid */}
            {project.metrics && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-nexus-elevated border border-nexus-border">
                {Object.entries(project.metrics).map(([key, val]) => (
                  <div key={key} className="text-center font-mono">
                    <div className="text-base sm:text-lg font-bold text-nexus-lime">{val}</div>
                    <div className="text-[10px] text-nexus-muted uppercase tracking-wider mt-0.5">
                      {key}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Technologies */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-nexus-muted mb-2">
                Technology Stack:
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded bg-nexus-ink border border-nexus-border text-xs font-mono text-nexus-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action CTAs */}
            <div className="pt-4 border-t border-nexus-border flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
              <div className="flex items-center gap-3">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-nexus-lime hover:bg-white text-nexus-ink font-bold tracking-wide transition-all shadow-[0_0_20px_rgb(var(--nx-accent)/0.25)]"
                  >
                    <span>Launch Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-nexus-ink hover:bg-nexus-elevated border border-nexus-border text-nexus-white transition-colors"
                  >
                    <Github className="w-4 h-4 text-nexus-lime" />
                    <span>View Repository</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="text-xs text-nexus-muted hover:text-white transition-colors"
              >
                Close Window [Esc]
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
