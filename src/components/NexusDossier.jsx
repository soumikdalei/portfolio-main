import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink, ShieldCheck, FileText, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import Magnetic from './Magnetic';
import { fadeUpVariant } from '../utils/motion';

export default function NexusDossier() {
  const { personal, certifications } = portfolioData;
  const [downloading, setDownloading] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => setDownloading(false), 1800);
  };

  return (
    <section id="dossier" className="relative py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-10 bg-nexus-carbon text-nexus-white border-t border-nexus-border overflow-hidden">
      <div className="absolute inset-0 bg-schematic-grid pointer-events-none opacity-20" />
      <div className="absolute top-1/3 left-10 w-[420px] h-[420px] bg-nexus-lime/[0.035] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto relative z-10 space-y-16">
        
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-nexus-border font-mono text-xs uppercase tracking-technical-wide text-nexus-muted">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-nexus-lime" />
            <span className="font-bold text-nexus-white">07 — Certifications &amp; Resume</span>
          </div>
          <div>
            <span>Credentials &amp; PDF Download</span>
          </div>
        </div>

        <div className="max-w-4xl space-y-3">
          <span className="font-mono text-xs uppercase tracking-technical-wide text-nexus-lime font-semibold">
            Credentials
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-display-tight text-nexus-white leading-tight">
            Certifications &amp; official resume.
          </h2>
          <p className="text-sm sm:text-base text-nexus-warm leading-relaxed font-normal max-w-2xl font-sans">
            Cloud AI, agentic, data science, and programming certifications alongside a direct download of {personal.name}&apos;s resume.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Certifications */}
          <div className="lg:col-span-7 space-y-4">
            <span className="font-mono text-xs uppercase text-nexus-muted tracking-wider block mb-2">
              Certifications
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  custom={idx}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-40px' }}
                  variants={fadeUpVariant}
                  className="group p-6 bg-nexus-surface border border-nexus-border hover:border-nexus-lime transition-colors duration-200 rounded-2xl flex flex-col justify-between shadow-xl"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 bg-nexus-lime/10 border border-nexus-lime/30 text-nexus-lime text-[10px] font-mono font-bold uppercase rounded">
                        {cert.badge}
                      </span>
                      <ShieldCheck className="w-4 h-4 text-nexus-lime shrink-0" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold font-sans text-nexus-white group-hover:text-nexus-lime transition-colors duration-200 leading-snug">
                      {cert.name}
                    </h3>
                  </div>

                  <div className="pt-4 mt-4 border-t border-white/[0.05] flex items-center justify-between font-mono text-xs text-nexus-muted">
                    <span>{cert.issuer}</span>
                    <span className="text-nexus-white flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-nexus-lime" />
                      {cert.issued}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Download Card */}
          <div className="lg:col-span-5 bg-nexus-surface border border-nexus-border p-6 sm:p-8 lg:p-10 flex flex-col justify-between font-mono space-y-6 sm:space-y-8 rounded-2xl shadow-2xl relative overflow-hidden">
            
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-nexus-border text-xs">
                <span className="text-nexus-muted">Curriculum Vitae</span>
                <span className="text-nexus-lime font-bold">PDF</span>
              </div>

              <div className="w-14 h-14 rounded-xl bg-nexus-ink border border-nexus-border flex items-center justify-center text-nexus-lime shadow-lg">
                <FileText className="w-7 h-7" />
              </div>

              <div>
                <h3 className="text-2xl font-bold font-sans text-nexus-white">
                  Download Resume
                </h3>
                <p className="mt-2 text-xs sm:text-sm font-sans text-nexus-warm leading-relaxed">
                  Includes full technical skills matrix, AI/ML &amp; MERN projects, B.Tech CSE academic record, and 2025 certifications.
                </p>
              </div>

              <div className="p-4 bg-nexus-elevated border border-nexus-border space-y-2 text-xs rounded-xl">
                <div className="flex flex-wrap items-center justify-between gap-2 text-nexus-muted">
                  <span>Filename</span>
                  <span className="text-nexus-white font-medium break-all sm:break-normal">{personal.resume.fileName}</span>
                </div>
                <div className="flex items-center justify-between text-nexus-muted">
                  <span>Size</span>
                  <span className="text-nexus-white font-medium">{personal.resume.fileSize}</span>
                </div>
                <div className="flex items-center justify-between text-nexus-muted">
                  <span>Candidate</span>
                  <span className="text-nexus-lime font-bold">{personal.name}</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-nexus-border">
              <Magnetic strength={0.18} className="w-full">
                <a
                  href={personal.resume.url}
                  download={personal.resume.fileName}
                  onClick={handleDownload}
                  className="w-full flex items-center justify-center gap-3 py-4 bg-nexus-lime hover:bg-nexus-white text-nexus-ink font-bold text-xs uppercase tracking-wider transition-colors duration-200 shadow-[0_0_25px_rgb(var(--nx-accent)/0.28)] rounded-xl"
                >
                  <Download className="w-4 h-4" />
                  <span>{downloading ? 'Downloading PDF...' : 'Download Resume (PDF)'}</span>
                </a>
              </Magnetic>

              <a
                href={personal.resume.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-1.5 py-2.5 text-xs text-nexus-muted hover:text-nexus-white uppercase tracking-wider transition-colors duration-200"
              >
                <span>Open in browser tab</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
