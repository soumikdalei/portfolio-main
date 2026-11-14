import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, CheckCircle, ExternalLink, Eye, Shield } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ResumeSection() {
  const { personal } = portfolioData;
  const [downloading, setDownloading] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => setDownloading(false), 2000);
  };

  return (
    <section id="resume" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-obsidian-border">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-12">
          <span className="font-mono text-xs text-cobalt-400 font-semibold tracking-wider">
            07 // DOSSIER
          </span>
          <div className="h-px flex-1 bg-obsidian-border" />
          <span className="font-mono text-xs text-text-muted uppercase">
            Curriculum Vitae
          </span>
        </div>

        {/* Central Architectural Download Card */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-obsidian-surface border border-obsidian-border p-8 sm:p-12 relative overflow-hidden shadow-2xl glow-cobalt">
          
          <div className="absolute top-0 right-0 w-96 h-96 bg-cobalt-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left Column: Details */}
            <div className="md:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cobalt-500/10 border border-cobalt-500/20 text-cobalt-400 text-xs font-mono">
                <Shield className="w-3.5 h-3.5" />
                <span>Verified Candidate Dossier</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Comprehensive Engineering Résumé
              </h2>

              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                Includes detailed breakdown of system architectures, quantitative project impacts, academic background, publication citations, and complete employment history.
              </p>

              {/* File Specs Matrix */}
              <div className="grid grid-cols-3 gap-3 pt-2 font-mono text-xs">
                <div className="p-3 rounded-lg bg-obsidian-void border border-obsidian-border">
                  <span className="text-[10px] text-text-muted uppercase block">Format</span>
                  <span className="text-white font-bold">Standard PDF</span>
                </div>
                <div className="p-3 rounded-lg bg-obsidian-void border border-obsidian-border">
                  <span className="text-[10px] text-text-muted uppercase block">File Weight</span>
                  <span className="text-white font-bold">{personal.resume.fileSize}</span>
                </div>
                <div className="p-3 rounded-lg bg-obsidian-void border border-obsidian-border">
                  <span className="text-[10px] text-text-muted uppercase block">Version</span>
                  <span className="text-white font-bold">{personal.resume.updatedDate}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Download Engine */}
            <div className="md:col-span-5 flex flex-col items-center justify-center p-6 rounded-2xl bg-obsidian-void/90 border border-obsidian-border space-y-4 text-center">
              <div className="w-16 h-16 rounded-2xl bg-obsidian-elevated border border-cobalt-500/40 flex items-center justify-center text-cobalt-400 shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                <FileText className="w-8 h-8" />
              </div>

              <div>
                <span className="font-mono text-xs text-text-primary block font-medium">
                  {personal.resume.fileName}
                </span>
                <span className="text-[11px] font-mono text-emerald-400 flex items-center justify-center gap-1 mt-0.5">
                  <CheckCircle className="w-3 h-3" /> Ready for Instant Download
                </span>
              </div>

              {/* One-Click Real Download Button */}
              <a
                href={personal.resume.url}
                download={personal.resume.fileName}
                onClick={handleDownload}
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-cobalt-600 hover:bg-cobalt-500 text-white text-xs font-semibold tracking-wide transition-all shadow-[0_0_25px_rgba(37,99,235,0.4)] hover:shadow-[0_0_35px_rgba(59,130,246,0.6)] active:scale-[0.98]"
              >
                <Download className="w-4 h-4" />
                <span>{downloading ? 'Downloading PDF...' : 'Download Official Résumé'}</span>
              </a>

              {/* Direct Tab View Fallback */}
              <a
                href={personal.resume.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-text-muted hover:text-white transition-colors"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Open in Browser Tab</span>
                <ExternalLink className="w-3 h-3 ml-0.5" />
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
