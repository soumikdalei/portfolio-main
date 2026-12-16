import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, ArrowUpRight, Github, Linkedin, Phone, MapPin, Send, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import Magnetic from './Magnetic';
import { fadeUpVariant } from '../utils/motion';

export default function NexusTransmission() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [copiedPayload, setCopiedPayload] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submittedPayload, setSubmittedPayload] = useState(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(personal.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const buildMailtoHref = (payload) => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${payload.name}`);
    const body = encodeURIComponent(
      `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`
    );
    return `mailto:${personal.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...formData };
    setSubmittedPayload(payload);
    window.location.href = buildMailtoHref(payload);
    setFormData({ name: '', email: '', message: '' });
  };

  const handleCopyPayload = () => {
    if (!submittedPayload) return;
    const text = `To: ${personal.contact.email}\nFrom: ${submittedPayload.name} <${submittedPayload.email}>\n\n${submittedPayload.message}`;
    navigator.clipboard.writeText(text);
    setCopiedPayload(true);
    setTimeout(() => setCopiedPayload(false), 2000);
  };

  return (
    <section id="contact" className="relative py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-10 bg-nexus-carbon text-nexus-white border-t border-nexus-border overflow-hidden">
      <div className="absolute inset-0 bg-schematic-grid pointer-events-none opacity-20" />
      <div className="absolute top-1/2 right-1/4 w-[420px] h-[420px] bg-nexus-lime/[0.035] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto relative z-10 space-y-16">
        
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-nexus-border font-mono text-xs uppercase tracking-technical-wide text-nexus-muted">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-nexus-lime" />
            <span className="font-bold text-nexus-white">08 — Contact</span>
          </div>
          <div>
            <span>Direct Communication</span>
          </div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeUpVariant}
          className="max-w-4xl space-y-5"
        >
          <span className="font-mono text-xs uppercase tracking-technical-wide text-nexus-lime font-semibold">
            Get in Touch
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif italic text-nexus-white tracking-tight leading-[1.04]">
            Let&apos;s build something durable.
          </h2>
          <p className="text-sm sm:text-base font-sans text-nexus-warm leading-relaxed font-normal max-w-2xl">
            Open to AI/ML engineering, full-stack software development roles, and enterprise AI collaborations. Based in {personal.status.location}.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-2">
          
          <div className="lg:col-span-5 space-y-6 font-mono">
            
            <div className="p-7 bg-nexus-surface border border-nexus-border rounded-2xl space-y-4 shadow-xl">
              <span className="text-[10px] uppercase text-nexus-muted tracking-wider block">
                Direct Email
              </span>
              
              <div className="flex items-center justify-between p-3.5 bg-nexus-ink border border-nexus-border rounded-xl">
                <a
                  href={`mailto:${personal.contact.email}`}
                  className="text-xs sm:text-sm text-nexus-white hover:text-nexus-lime font-semibold truncate transition-colors"
                >
                  {personal.contact.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="p-2 bg-nexus-elevated hover:bg-nexus-lime text-nexus-lime hover:text-nexus-ink transition-colors duration-200 rounded-lg"
                  aria-label="Copy email address"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {copied && (
                <div className="text-xs text-nexus-lime flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5" />
                  <span>Copied to clipboard.</span>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <span className="text-[10px] uppercase text-nexus-muted tracking-wider block">
                Direct Links &amp; Channels
              </span>

              <div className="grid grid-cols-1 gap-2.5 text-xs">
                <a
                  href={`tel:${personal.contact.phone.replaceAll(' ', '')}`}
                  className="p-4 bg-nexus-surface border border-nexus-border hover:border-nexus-lime rounded-xl flex items-center justify-between transition-colors duration-200 group"
                >
                  <span className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-nexus-lime" />
                    <span>{personal.contact.phone}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-nexus-muted group-hover:text-nexus-white transition-colors" />
                </a>

                <a
                  href={personal.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-nexus-surface border border-nexus-border hover:border-nexus-lime rounded-xl flex items-center justify-between transition-colors duration-200 group"
                >
                  <span className="flex items-center gap-3">
                    <Github className="w-4 h-4 text-nexus-lime" />
                    <span>github.com/soumikdalei</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-nexus-muted group-hover:text-nexus-white transition-colors" />
                </a>

                <a
                  href={personal.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-nexus-surface border border-nexus-border hover:border-nexus-lime rounded-xl flex items-center justify-between transition-colors duration-200 group"
                >
                  <span className="flex items-center gap-3">
                    <Linkedin className="w-4 h-4 text-nexus-lime" />
                    <span>linkedin.com/in/soumikdalei</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-nexus-muted group-hover:text-nexus-white transition-colors" />
                </a>

                <div className="p-4 bg-nexus-surface border border-nexus-border rounded-xl flex items-center gap-3 text-nexus-muted">
                  <MapPin className="w-4 h-4 text-nexus-cobalt shrink-0" />
                  <span>{personal.status.location}</span>
                </div>
              </div>
            </div>

          </div>

          <div className="lg:col-span-7 bg-nexus-surface border border-nexus-border rounded-2xl p-5 sm:p-8 lg:p-10 font-mono shadow-2xl">
            
            <div className="flex items-center justify-between pb-5 border-b border-nexus-border text-xs text-nexus-muted mb-6">
              <span>Compose Email Inquiry</span>
              <span className="text-nexus-lime font-semibold truncate ml-2">{personal.contact.email}</span>
            </div>

            {submittedPayload ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-12 h-12 rounded-xl bg-nexus-lime/10 border border-nexus-lime text-nexus-lime flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-sans text-nexus-white">
                  Email Draft Prepared
                </h3>
                <p className="text-xs sm:text-sm text-nexus-warm max-w-md mx-auto font-sans">
                  Your default mail client was opened with your pre-filled message to <span className="text-nexus-white font-mono">{personal.contact.email}</span>. You can also reopen or copy it below.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={buildMailtoHref(submittedPayload)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-nexus-lime text-nexus-ink font-bold text-xs uppercase rounded-lg"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Reopen Mail Draft</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyPayload}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-nexus-elevated border border-nexus-border text-xs text-nexus-white hover:border-nexus-lime rounded-lg"
                  >
                    {copiedPayload ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-nexus-lime" />}
                    <span>{copiedPayload ? 'Message Copied' : 'Copy Message'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmittedPayload(null)}
                    className="px-4 py-2.5 text-xs text-nexus-muted hover:text-nexus-white transition-colors"
                  >
                    Compose New
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="nexus-name" className="text-nexus-muted uppercase tracking-wider block">
                      Name <span className="text-nexus-lime">*</span>
                    </label>
                    <input
                      id="nexus-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-4 py-3 bg-nexus-ink border border-nexus-border focus:border-nexus-lime text-nexus-white placeholder-nexus-muted focus:outline-none transition-colors duration-200 rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="nexus-email" className="text-nexus-muted uppercase tracking-wider block">
                      Email <span className="text-nexus-lime">*</span>
                    </label>
                    <input
                      id="nexus-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 bg-nexus-ink border border-nexus-border focus:border-nexus-lime text-nexus-white placeholder-nexus-muted focus:outline-none transition-colors duration-200 rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="nexus-message" className="text-nexus-muted uppercase tracking-wider block">
                    Message <span className="text-nexus-lime">*</span>
                  </label>
                  <textarea
                    id="nexus-message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share role details, engineering scope, or project timeline..."
                    className="w-full px-4 py-3 bg-nexus-ink border border-nexus-border focus:border-nexus-lime text-nexus-white placeholder-nexus-muted focus:outline-none transition-colors duration-200 resize-none rounded-xl"
                  />
                </div>

                <Magnetic strength={0.14} className="w-full">
                  <button
                    type="submit"
                    className="w-full py-4 inline-flex items-center justify-center gap-2 bg-nexus-lime hover:bg-nexus-white text-nexus-ink font-bold text-xs uppercase tracking-technical-wide transition-colors duration-200 shadow-[0_0_20px_rgb(var(--nx-accent)/0.25)] rounded-xl"
                  >
                    <Send className="w-4 h-4" />
                    <span>Open Email Draft</span>
                  </button>
                </Magnetic>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
