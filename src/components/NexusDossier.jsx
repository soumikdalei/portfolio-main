import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink, ShieldCheck, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function NexusDossier() {
  const { personal, certifications } = portfolioData;
  const [downloading, setDownloading] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => setDownloading(false), 2000);
  };

  return (
    <section id="dossier" className="relative py-32 px-6 sm:px-10 bg-nexus-carbon text-nexus-white border-t border-nexus-border overflow-hidden">
      
      {/* Schematic Grid */}
      <div className="absolute inset-0 bg-schematic-grid pointer-events-none opacity-20" />

      {/* Atmospheric Ambient Bloom */}
      <div className="absolute top-1/3 left-10 w-[450px] h-[450px] bg-nexus-lime/[0.035] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto relative z-10 space-y-20">
        
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-nexus-border font-mono text-xs uppercase tracking-technical-wide text-nexus-muted">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-nexus-lime" />
            <span className="font-bold text-nexus-white">06 // CREDENTIALS & DOSSIER</span>
          </div>
          <div>
            <span>VERIFICATION // CRYPTOGRAPHIC_PROOFS</span>
          </div>
        </div>

        {/* Title */}
        <div className="max-w-4xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-technical-wide text-nexus-lime font-bold">
            [ CERTIFIED ARCHITECT DOSSIER ]
          </span>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-display-tight text-nexus-white uppercase leading-tight">
            Verified Certifications & Curriculum Vitae.
          </h2>
          <p className="text-sm sm:text-base text-nexus-muted leading-relaxed font-normal max-w-2xl font-sans">
            Independent institutional credentials validating cloud systems, neural models, and deep learning architectures, accompanied by the official downloadable engineering dossier.
          </p>
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Certifications Grid */}
          <div className="lg:col-span-7 space-y-4">
            <span className="font-mono text-xs uppercase text-nexus-muted tracking-wider block mb-2">
              // ACCREDITED CERTIFICATIONS & HONORS:
            </span>

            <div className="space-y-4">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="group p-6 bg-nexus-surface border border-nexus-border hover:border-nexus-lime transition-all duration-200 rounded-2xl flex flex-col justify-between shadow-xl"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <span className="px-2.5 py-0.5 bg-nexus-lime/10 border border-nexus-lime/30 text-nexus-lime text-[10px] font-mono font-bold uppercase rounded">
                        {cert.badge}
                      </span>
                      <h4 className="text-lg font-bold font-sans text-nexus-white mt-2 group-hover:text-nexus-lime transition-colors duration-200">
                        {cert.name}
                      </h4>
                      <div className="font-mono text-xs text-nexus-muted mt-0.5">
                        Issuer: {cert.issuer} · Issued {cert.issued}
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-nexus-elevated border border-nexus-border text-nexus-lime">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/[0.05] flex items-center justify-between font-mono text-xs">
                    <span className="text-[11px] text-nexus-muted">ID: {cert.credentialId}</span>
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-nexus-lime hover:underline"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Download Engine Card */}
          <div className="lg:col-span-5 bg-nexus-surface border border-nexus-border p-8 sm:p-10 flex flex-col justify-between font-mono space-y-8 rounded-2xl shadow-2xl relative overflow-hidden">
            
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-nexus-border text-xs">
                <span className="text-nexus-muted">DOSSIER // OFFICIAL_CV</span>
                <span className="text-nexus-lime font-bold">PDF · VALID</span>
              </div>

              <div className="w-16 h-16 rounded-xl bg-nexus-ink border border-nexus-border flex items-center justify-center text-nexus-lime shadow-lg">
                <FileText className="w-8 h-8" />
              </div>

              <div>
                <h3 className="text-2xl font-bold font-sans text-nexus-white">
                  Engineering Dossier
                </h3>
                <p className="mt-2 text-xs sm:text-sm font-sans text-nexus-muted leading-relaxed">
                  Complete candidate documentation encompassing architectural deliverables, quantitative impacts, and validated employment history.
                </p>
              </div>

              {/* Specs */}
              <div className="p-4 bg-nexus-elevated border border-nexus-border space-y-2 text-xs rounded-xl">
                <div className="flex items-center justify-between text-nexus-muted">
                  <span>File Format:</span>
                  <span className="text-nexus-white font-medium">Standard PDF 1.4</span>
                </div>
                <div className="flex items-center justify-between text-nexus-muted">
                  <span>File Weight:</span>
                  <span className="text-nexus-white font-medium">{personal.resume.fileSize}</span>
                </div>
                <div className="flex items-center justify-between text-nexus-muted">
                  <span>Status:</span>
                  <span className="text-nexus-lime font-bold">Verified Authentic</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4 border-t border-nexus-border">
              <a
                href={personal.resume.url}
                download={personal.resume.fileName}
                onClick={handleDownload}
                className="w-full flex items-center justify-center gap-3 py-4 bg-nexus-lime hover:bg-white text-nexus-ink font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-[0_0_25px_rgba(197,243,106,0.3)] rounded-xl"
              >
                <Download className="w-4 h-4" />
                <span>{downloading ? 'Delivering File...' : 'Download Official Dossier'}</span>
              </a>

              <a
                href={personal.resume.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-1.5 py-2.5 text-xs text-nexus-muted hover:text-white uppercase tracking-wider transition-colors duration-200"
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
