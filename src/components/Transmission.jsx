import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check, Send, ArrowUpRight, Github, Linkedin, Twitter, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Transmission() {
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
    <section id="contact" className="relative py-32 px-6 sm:px-10 bg-[#08080A] text-atelier-stark border-t border-atelier-ink-border overflow-hidden">
      
      {/* Background Grid */}
      <div className="absolute inset-0 bg-schematic-grid pointer-events-none opacity-20" />

      <div className="max-w-[1400px] mx-auto relative z-10 space-y-20">
        
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-atelier-ink-border font-mono text-xs uppercase tracking-technical-wide text-atelier-muted">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-atelier-signal" />
            <span className="font-semibold text-atelier-stark">06 // TRANSMISSION CHAMBER</span>
          </div>
          <div>
            <span>PROTOCOL // ENCRYPTED_DIRECT_DISPATCH</span>
          </div>
        </div>

        {/* Dramatic Closing Headline */}
        <div className="max-w-4xl space-y-6">
          <span className="font-mono text-xs uppercase tracking-technical-wide text-atelier-signal font-semibold">
            [ ENGAGEMENT PARAMETERS ]
          </span>
          <h2 className="text-5xl sm:text-7xl md:text-8xl font-serif italic text-white tracking-tight leading-[0.98]">
            "Let's architect the deterministic future."
          </h2>
          <p className="text-sm sm:text-base font-sans text-atelier-muted leading-relaxed font-normal max-w-2xl">
            Open for engineering leadership mandates, AI systems advisory, and foundational software collaborations. Transmissions received with under 24-hour response latency.
          </p>
        </div>

        {/* Form and Contact Channels Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-6">
          
          {/* Left: Direct Copy & Channels */}
          <div className="lg:col-span-5 space-y-8 font-mono">
            
            {/* Click to Copy Box */}
            <div className="p-8 bg-atelier-ink-card border border-atelier-ink-border space-y-4">
              <span className="text-[10px] uppercase text-atelier-muted tracking-wider block">
                Direct Transmission Address:
              </span>
              
              <div className="flex items-center justify-between p-4 bg-black border border-atelier-ink-border">
                <span className="text-xs sm:text-sm text-atelier-stark font-bold truncate">
                  {personal.contact.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="p-2 bg-atelier-ink-card hover:bg-atelier-signal text-atelier-signal hover:text-white transition-colors"
                  aria-label="Copy email"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {copied && (
                <div className="text-xs text-atelier-signal flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5" />
                  <span>Transferred to system clipboard.</span>
                </div>
              )}
            </div>

            {/* Social Channels Network */}
            <div className="space-y-3">
              <span className="text-[10px] uppercase text-atelier-muted tracking-wider block">
                Network Coordinates:
              </span>

              <div className="grid grid-cols-1 gap-2 text-xs">
                <a
                  href={personal.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-atelier-ink-card border border-atelier-ink-border hover:border-atelier-signal flex items-center justify-between transition-colors group"
                >
                  <span className="flex items-center gap-3">
                    <Github className="w-4 h-4 text-atelier-signal" />
                    <span>GITHUB // CODE REPOSITORIES</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-atelier-muted group-hover:text-white transition-colors" />
                </a>

                <a
                  href={personal.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-atelier-ink-card border border-atelier-ink-border hover:border-atelier-signal flex items-center justify-between transition-colors group"
                >
                  <span className="flex items-center gap-3">
                    <Linkedin className="w-4 h-4 text-atelier-signal" />
                    <span>LINKEDIN // VERIFIED PROFESSIONAL</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-atelier-muted group-hover:text-white transition-colors" />
                </a>

                <a
                  href={personal.contact.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-atelier-ink-card border border-atelier-ink-border hover:border-atelier-signal flex items-center justify-between transition-colors group"
                >
                  <span className="flex items-center gap-3">
                    <Twitter className="w-4 h-4 text-atelier-signal" />
                    <span>X // ENGINEERING DISPATCHES</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-atelier-muted group-hover:text-white transition-colors" />
                </a>
              </div>
            </div>

          </div>

          {/* Right: Transmission Dispatch Form */}
          <div className="lg:col-span-7 bg-atelier-ink-card border border-atelier-ink-border p-8 sm:p-12 font-mono">
            
            <div className="flex items-center justify-between pb-6 border-b border-atelier-ink-border text-xs text-atelier-muted mb-6">
              <span>DISPATCH_PROTOCOL // INGESTION</span>
              <span className="text-atelier-signal">STATUS: READY</span>
            </div>

            {submitted ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-12 h-12 rounded bg-atelier-signal/10 border border-atelier-signal text-atelier-signal flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-sans text-white uppercase">
                  Transmission Recorded
                </h3>
                <p className="text-xs sm:text-sm text-atelier-muted max-w-sm mx-auto font-sans">
                  Your communication parameters have been logged. Review will initiate shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-4 py-2 bg-atelier-ink-elevated border border-atelier-ink-border text-xs text-atelier-signal hover:text-white transition-colors"
                >
                  [ Transmit another record ]
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 text-xs">
                <div className="space-y-2">
                  <label htmlFor="atelier-name" className="text-atelier-muted uppercase tracking-wider block">
                    Identity / Name <span className="text-atelier-signal">*</span>
                  </label>
                  <input
                    id="atelier-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="E.g., Margaret Hamilton"
                    className="w-full px-4 py-3 bg-black border border-atelier-ink-border focus:border-atelier-signal text-atelier-stark placeholder-atelier-muted focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="atelier-email" className="text-atelier-muted uppercase tracking-wider block">
                    Return Transmission Email <span className="text-atelier-signal">*</span>
                  </label>
                  <input
                    id="atelier-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="margaret@mit.edu"
                    className="w-full px-4 py-3 bg-black border border-atelier-ink-border focus:border-atelier-signal text-atelier-stark placeholder-atelier-muted focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="atelier-message" className="text-atelier-muted uppercase tracking-wider block">
                    Transmission Content <span className="text-atelier-signal">*</span>
                  </label>
                  <textarea
                    id="atelier-message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Specify project parameters, technical scope, or engineering leadership inquiry..."
                    className="w-full px-4 py-3 bg-black border border-atelier-ink-border focus:border-atelier-signal text-atelier-stark placeholder-atelier-muted focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 bg-atelier-signal hover:bg-atelier-signal-bright text-white font-bold text-xs uppercase tracking-technical-wide transition-all shadow-[0_0_20px_rgba(255,68,0,0.3)] disabled:opacity-50"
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
