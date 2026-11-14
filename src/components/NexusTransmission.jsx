import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check, Send, ArrowUpRight, Github, Linkedin, Twitter } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function NexusTransmission() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(personal.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }, 900);
  };

  return (
    <section id="contact" className="relative py-32 px-6 sm:px-10 bg-nexus-carbon text-nexus-white border-t border-nexus-border overflow-hidden">
      
      {/* Background Spatial Grid */}
      <div className="absolute inset-0 bg-schematic-grid pointer-events-none opacity-20" />

      {/* Atmospheric Ambient Bloom */}
      <div className="absolute top-1/2 right-1/4 w-[450px] h-[450px] bg-nexus-lime/[0.035] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto relative z-10 space-y-20">
        
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-nexus-border font-mono text-xs uppercase tracking-technical-wide text-nexus-muted">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-nexus-lime" />
            <span className="font-bold text-nexus-white">07 // TRANSMISSION CHAMBER</span>
          </div>
          <div>
            <span>PROTOCOL // ENCRYPTED_DISPATCH</span>
          </div>
        </div>

        {/* Dramatic Closing Headline */}
        <div className="max-w-4xl space-y-6">
          <span className="font-mono text-xs uppercase tracking-technical-wide text-nexus-lime font-bold">
            [ DIRECT TRANSMISSION PROTOCOL ]
          </span>
          <h2 className="text-5xl sm:text-7xl md:text-8xl font-serif italic text-white tracking-tight leading-[0.98]">
            "Let's architect the deterministic future."
          </h2>
          <p className="text-sm sm:text-base font-sans text-nexus-muted leading-relaxed font-normal max-w-2xl">
            Available for select engineering leadership mandates, AI systems advisory, and foundational software collaborations. Transmissions received with under 24-hour response latency.
          </p>
        </div>

        {/* Channels & Form Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-4">
          
          {/* Left: Direct Email Copy & Socials */}
          <div className="lg:col-span-5 space-y-8 font-mono">
            
            {/* Copy Address Box */}
            <div className="p-8 bg-nexus-surface border border-nexus-border rounded-2xl space-y-4 shadow-xl">
              <span className="text-[10px] uppercase text-nexus-muted tracking-wider block">
                Direct Ingestion Channel:
              </span>
              
              <div className="flex items-center justify-between p-4 bg-nexus-ink border border-nexus-border rounded-xl">
                <span className="text-xs sm:text-sm text-nexus-white font-bold truncate">
                  {personal.contact.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="p-2 bg-nexus-elevated hover:bg-nexus-lime text-nexus-lime hover:text-nexus-ink transition-colors duration-200 rounded-lg"
                  aria-label="Copy email"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {copied && (
                <div className="text-xs text-nexus-lime flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5" />
                  <span>Transferred to system clipboard.</span>
                </div>
              )}
            </div>

            {/* Social Network */}
            <div className="space-y-3">
              <span className="text-[10px] uppercase text-nexus-muted tracking-wider block">
                Network Coordinates:
              </span>

              <div className="grid grid-cols-1 gap-2 text-xs">
                <a
                  href={personal.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-nexus-surface border border-nexus-border hover:border-nexus-lime rounded-xl flex items-center justify-between transition-colors duration-200 group"
                >
                  <span className="flex items-center gap-3">
                    <Github className="w-4 h-4 text-nexus-lime" />
                    <span>GITHUB // CODE REPOSITORIES</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-nexus-muted group-hover:text-white transition-colors" />
                </a>

                <a
                  href={personal.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-nexus-surface border border-nexus-border hover:border-nexus-lime rounded-xl flex items-center justify-between transition-colors duration-200 group"
                >
                  <span className="flex items-center gap-3">
                    <Linkedin className="w-4 h-4 text-nexus-lime" />
                    <span>LINKEDIN // VERIFIED PROFILE</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-nexus-muted group-hover:text-white transition-colors" />
                </a>

                <a
                  href={personal.contact.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-nexus-surface border border-nexus-border hover:border-nexus-lime rounded-xl flex items-center justify-between transition-colors duration-200 group"
                >
                  <span className="flex items-center gap-3">
                    <Twitter className="w-4 h-4 text-nexus-lime" />
                    <span>X // ENGINEERING DISPATCHES</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-nexus-muted group-hover:text-white transition-colors" />
                </a>
              </div>
            </div>

          </div>

          {/* Right: Dispatch Transmission Form */}
          <div className="lg:col-span-7 bg-nexus-surface border border-nexus-border rounded-2xl p-8 sm:p-12 font-mono shadow-2xl">
            
            <div className="flex items-center justify-between pb-6 border-b border-nexus-border text-xs text-nexus-muted mb-6">
              <span>TRANSMISSION_PROTOCOL // DISPATCH</span>
              <span className="text-nexus-lime font-bold">READY</span>
            </div>

            {submitted ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-12 h-12 rounded-xl bg-nexus-lime/10 border border-nexus-lime text-nexus-lime flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-sans text-nexus-white uppercase">
                  Transmission Recorded
                </h3>
                <p className="text-xs sm:text-sm text-nexus-muted max-w-sm mx-auto font-sans">
                  Your communication parameters have been logged. Review will initiate shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-4 py-2 bg-nexus-elevated border border-nexus-border text-xs text-nexus-lime hover:text-white transition-colors rounded-lg"
                >
                  [ Transmit another dispatch ]
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 text-xs">
                <div className="space-y-2">
                  <label htmlFor="nexus-name" className="text-nexus-muted uppercase tracking-wider block">
                    Identity / Name <span className="text-nexus-lime">*</span>
                  </label>
                  <input
                    id="nexus-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="E.g., Margaret Hamilton"
                    className="w-full px-4 py-3 bg-nexus-ink border border-nexus-border focus:border-nexus-lime text-nexus-white placeholder-nexus-muted focus:outline-none transition-colors duration-200 rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="nexus-email" className="text-nexus-muted uppercase tracking-wider block">
                    Return Email Address <span className="text-nexus-lime">*</span>
                  </label>
                  <input
                    id="nexus-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="margaret@mit.edu"
                    className="w-full px-4 py-3 bg-nexus-ink border border-nexus-border focus:border-nexus-lime text-nexus-white placeholder-nexus-muted focus:outline-none transition-colors duration-200 rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="nexus-message" className="text-nexus-muted uppercase tracking-wider block">
                    Payload Message <span className="text-nexus-lime">*</span>
                  </label>
                  <textarea
                    id="nexus-message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Detail engineering scope, technical architecture parameters, or leadership inquiry..."
                    className="w-full px-4 py-3 bg-nexus-ink border border-nexus-border focus:border-nexus-lime text-nexus-white placeholder-nexus-muted focus:outline-none transition-colors duration-200 resize-none rounded-xl"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 bg-nexus-lime hover:bg-white text-nexus-ink font-bold text-xs uppercase tracking-technical-wide transition-all duration-200 shadow-[0_0_20px_rgba(197,243,106,0.3)] disabled:opacity-50 rounded-xl"
                >
                  <span>{submitting ? 'DISPATCHING...' : 'DISPATCH TRANSMISSION RECORD'}</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
