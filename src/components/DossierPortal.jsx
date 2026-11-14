import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink, ShieldCheck, FileText, CheckCircle2, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function DossierPortal() {
  const { personal, certifications } = portfolioData;
  const [downloading, setDownloading] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => setDownloading(false), 2000);
  };

  return (
    <section id="dossier" className="relative py-32 px-6 sm:px-10 bg-[#08080A] text-atelier-stark border-t border-atelier-ink-border overflow-hidden">
      
      {/* Schematic Grid */}
      <div className="absolute inset-0 bg-schematic-grid pointer-events-none opacity-25" />

      <div className="max-w-[1400px] mx-auto relative z-10 space-y-20">
        
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-atelier-ink-border font-mono text-xs uppercase tracking-technical-wide text-atelier-muted">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-atelier-signal" />
            <span className="font-semibold text-atelier-stark">05 // CREDENTIALS & DOSSIER</span>
          </div>
          <div>
            <span>VERIFICATION // CRYPTOGRAPHIC_AUTHENTICITY</span>
          </div>
        </div>

        {/* Title */}
        <div className="max-w-4xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-technical-wide text-atelier-signal font-semibold">
            [ CERTIFIED ARCHITECT RECORD ]
          </span>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-display-tight text-white uppercase leading-tight">
            Verified Certifications & Engineering Dossier.
          </h2>
          <p className="text-sm sm:text-base text-atelier-muted leading-relaxed font-normal">
            Independent institutional credentials validating cloud systems, neural models, and deep learning architectures, accompanied by the complete downloadable curriculum vitae.
          </p>
        </div>

        {/* Main Split: Left Certifications Grid (7 cols) / Right Resume Download Hub (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Certifications Grid */}
          <div className="lg:col-span-7 space-y-4">
            <span className="font-mono text-xs uppercase text-atelier-muted tracking-wider block mb-2">
              // ACCREDITED CERTIFICATIONS & HONORS:
            </span>

            <div className="space-y-4">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="group p-6 bg-atelier-ink-card border border-atelier-ink-border hover:border-atelier-signal transition-all duration-200 flex flex-col justify-between"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <span className="px-2 py-0.5 bg-atelier-signal/10 border border-atelier-signal/30 text-atelier-signal text-[10px] font-mono font-bold uppercase">
                        {cert.badge}
                      </span>
                      <h4 className="text-lg font-bold font-sans text-white mt-2 group-hover:text-atelier-signal transition-colors">
                        {cert.name}
                      </h4>
                      <div className="font-mono text-xs text-atelier-muted mt-0.5">
                        Issuer: {cert.issuer} · Issued {cert.issued}
                      </div>
                    </div>

                    <div className="p-3 rounded bg-atelier-ink-elevated border border-atelier-ink-border text-atelier-signal">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/[0.05] flex items-center justify-between font-mono text-xs">
                    <span className="text-[11px] text-atelier-muted">ID: {cert.credentialId}</span>
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-atelier-signal hover:underline"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: The Download Engine Dossier Card */}
          <div className="lg:col-span-5 bg-atelier-ink-card border border-atelier-ink-border p-8 sm:p-10 flex flex-col justify-between font-mono space-y-8 relative overflow-hidden shadow-2xl">
            
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-atelier-ink-border text-xs">
                <span className="text-atelier-muted">DOSSIER // OFFICIAL_CV</span>
                <span className="text-atelier-signal font-bold">PDF · VALID</span>
              </div>

              <div className="w-16 h-16 rounded bg-black border border-atelier-ink-border flex items-center justify-center text-atelier-signal shadow-lg">
                <FileText className="w-8 h-8" />
              </div>

              <div>
                <h3 className="text-2xl font-bold font-sans text-white">
                  Curriculum Vitae
                </h3>
                <p className="mt-2 text-xs sm:text-sm font-sans text-atelier-muted leading-relaxed">
                  Complete candidate documentation encompassing technical patents, architectural deliverables, publication citations, and quantified operational metrics.
                </p>
              </div>

              {/* File Specs */}
              <div className="p-4 bg-atelier-ink-elevated border border-atelier-ink-border space-y-2 text-xs">
                <div className="flex items-center justify-between text-atelier-muted">
                  <span>File Architecture:</span>
                  <span className="text-atelier-stark">Standard PDF 1.4</span>
                </div>
                <div className="flex items-center justify-between text-atelier-muted">
                  <span>Asset Size:</span>
                  <span className="text-atelier-stark">{personal.resume.fileSize}</span>
                </div>
                <div className="flex items-center justify-between text-atelier-muted">
                  <span>Verified Edition:</span>
                  <span className="text-atelier-stark">{personal.resume.updatedDate}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4 border-t border-atelier-ink-border">
              <a
                href={personal.resume.url}
                download={personal.resume.fileName}
                onClick={handleDownload}
                className="w-full flex items-center justify-center gap-3 py-4 bg-atelier-signal hover:bg-atelier-signal-bright text-white font-semibold text-xs uppercase tracking-wider transition-all shadow-[0_0_25px_rgba(255,68,0,0.35)]"
              >
                <Download className="w-4 h-4" />
                <span>{downloading ? 'Delivering File...' : 'Download Official Dossier'}</span>
              </a>

              <a
                href={personal.resume.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-1.5 py-2.5 text-xs text-atelier-muted hover:text-white uppercase tracking-wider transition-colors"
              >
                <span>Inspect in browser tab</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
