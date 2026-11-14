import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, Terminal, CheckCircle2, Layers, Cpu } from 'lucide-react';

export default function ProjectModal({ project, isOpen, onClose }) {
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
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-3xl bg-obsidian-surface border border-obsidian-border rounded-2xl shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto z-10 space-y-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between pb-4 border-b border-obsidian-border">
              <div>
                <span className="font-mono text-xs text-cobalt-400 uppercase tracking-wider">
                  Case Study // {project.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                  {project.title}
                </h3>
                <p className="text-sm text-text-secondary mt-1">
                  {project.tagline}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg bg-obsidian-void border border-obsidian-border text-text-muted hover:text-white hover:border-white/20 transition-colors"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Problem & Solution Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 rounded-xl bg-obsidian-void border border-obsidian-border space-y-2">
                <span className="text-xs font-mono text-rose-400 font-semibold uppercase tracking-wider">
                  Problem Context
                </span>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-obsidian-void border border-obsidian-border space-y-2">
                <span className="text-xs font-mono text-emerald-400 font-semibold uppercase tracking-wider">
                  Engineered Solution
                </span>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Highlights */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-3 flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-cobalt-400" />
                <span>Architecture Highlights & Metrics</span>
              </h4>
              <ul className="space-y-2.5">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-secondary">
                    <CheckCircle2 className="w-4 h-4 text-cobalt-400 shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Metrics Grid */}
            {project.metrics && (
              <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                {Object.entries(project.metrics).map(([key, val]) => (
                  <div key={key} className="text-center">
                    <div className="font-mono text-lg font-bold text-white">{val}</div>
                    <div className="font-mono text-[10px] text-text-muted uppercase tracking-wider mt-0.5">
                      {key}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Technologies */}
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-2">
                Technology Stack:
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded bg-obsidian-void border border-obsidian-border text-xs font-mono text-text-primary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action CTAs */}
            <div className="pt-4 border-t border-obsidian-border flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cobalt-600 hover:bg-cobalt-500 text-white text-xs font-medium tracking-wide transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)]"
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
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-obsidian-void hover:bg-obsidian-elevated border border-obsidian-border text-text-primary text-xs font-mono transition-colors"
                  >
                    <Github className="w-4 h-4 text-cobalt-400" />
                    <span>View Repository</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="text-xs font-mono text-text-muted hover:text-white transition-colors"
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
