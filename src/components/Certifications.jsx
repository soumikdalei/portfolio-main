import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Certifications() {
  const { certifications } = portfolioData;

  return (
    <section id="certifications" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-obsidian-border bg-obsidian-void/60">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-12">
          <span className="font-mono text-xs text-cobalt-400 font-semibold tracking-wider">
            06 // CREDENTIALS
          </span>
          <div className="h-px flex-1 bg-obsidian-border" />
          <span className="font-mono text-xs text-text-muted uppercase">
            Certifications & Accreditations
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              Verified certifications & industry honors.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-text-secondary">
              Independently verified technical credentials validating systems architecture, machine learning engineering, and deep learning proficiency.
            </p>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-2 rounded-lg self-start md:self-auto">
            <ShieldCheck className="w-4 h-4" />
            <span>Cryptographically Verified</span>
          </div>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 rounded-2xl bg-obsidian-surface border border-obsidian-border hover:border-obsidian-border-hover transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 rounded-md bg-cobalt-500/10 border border-cobalt-500/20 text-cobalt-400 text-xs font-mono">
                    {cert.badge}
                  </span>
                  <span className="text-xs font-mono text-text-muted">
                    {cert.issued}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white tracking-wide group-hover:text-cobalt-300 transition-colors">
                  {cert.name}
                </h3>

                <p className="text-sm font-mono text-text-secondary mt-1">
                  {cert.issuer}
                </p>

                <div className="mt-4 p-3 rounded-lg bg-obsidian-void border border-obsidian-border font-mono text-xs text-text-muted">
                  <span className="text-[10px] uppercase tracking-wider block text-text-muted">ID:</span>
                  <span className="text-text-primary text-[11px] select-all">{cert.credentialId}</span>
                </div>
              </div>

              {/* Verify Link */}
              <div className="mt-6 pt-4 border-t border-white/[0.04]">
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-cobalt-400 hover:text-cobalt-300 transition-colors"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Verify Credential</span>
                  <ExternalLink className="w-3 h-3 ml-0.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
