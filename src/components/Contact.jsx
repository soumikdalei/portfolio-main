import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check, Send, Github, Linkedin, Twitter, ArrowUpRight, Terminal, MessageSquare } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate lightweight deterministic submission
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  return (
    <section id="contact" className="relative py-28 px-4 sm:px-6 lg:px-8 border-t border-obsidian-border bg-obsidian-void/90">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-12">
          <span className="font-mono text-xs text-cobalt-400 font-semibold tracking-wider">
            08 // TRANSMISSION
          </span>
          <div className="h-px flex-1 bg-obsidian-border" />
          <span className="font-mono text-xs text-text-muted uppercase">
            Direct Communications
          </span>
        </div>

        {/* Closing Headline */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            Let's engineer something exceptional together.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-text-secondary">
            Whether exploring an engineering leadership role, architectural advisory, or strategic collaboration on applied AI systems — my transmission channels are open.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Ingestion Card & Socials */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Email Copy Container */}
            <div className="p-6 rounded-2xl bg-obsidian-surface border border-obsidian-border space-y-4">
              <span className="font-mono text-xs text-text-muted uppercase tracking-wider block">
                Primary Direct Channel:
              </span>
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-obsidian-void border border-obsidian-border">
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <Mail className="w-4 h-4 text-cobalt-400 shrink-0" />
                  <span className="font-mono text-xs sm:text-sm text-text-primary truncate">
                    {personal.contact.email}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-obsidian-surface hover:bg-obsidian-elevated border border-obsidian-border text-cobalt-400 hover:text-white transition-colors shrink-0"
                  title="Copy email to clipboard"
                  aria-label="Copy email address"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {copied && (
                <div className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5" />
                  <span>Email address copied to clipboard!</span>
                </div>
              )}
            </div>

            {/* Social Channels Network */}
            <div className="p-6 rounded-2xl bg-obsidian-surface border border-obsidian-border space-y-4">
              <span className="font-mono text-xs text-text-muted uppercase tracking-wider block">
                Professional Network:
              </span>

              <div className="space-y-2.5">
                <a
                  href={personal.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-obsidian-void border border-obsidian-border hover:border-cobalt-500/50 hover:bg-obsidian-elevated transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="w-4 h-4 text-cobalt-400" />
                    <span className="text-sm font-medium text-text-primary">LinkedIn Profile</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-white transition-colors" />
                </a>

                <a
                  href={personal.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-obsidian-void border border-obsidian-border hover:border-cobalt-500/50 hover:bg-obsidian-elevated transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <Github className="w-4 h-4 text-cobalt-400" />
                    <span className="text-sm font-medium text-text-primary">GitHub Codebase</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-white transition-colors" />
                </a>

                <a
                  href={personal.contact.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-obsidian-void border border-obsidian-border hover:border-cobalt-500/50 hover:bg-obsidian-elevated transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <Twitter className="w-4 h-4 text-cobalt-400" />
                    <span className="text-sm font-medium text-text-primary">X (Twitter) Feed</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-white transition-colors" />
                </a>
              </div>
            </div>

            {/* Availability Notice */}
            <div className="p-4 rounded-xl bg-obsidian-surface border border-obsidian-border font-mono text-xs text-text-secondary flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Typical latency response: under 24 hours.</span>
            </div>

          </div>

          {/* Right Column: Transmission Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-obsidian-surface border border-obsidian-border shadow-2xl relative">
              
              <div className="flex items-center justify-between pb-6 border-b border-white/[0.06] mb-6">
                <div className="flex items-center gap-2 text-xs font-mono text-text-muted">
                  <Terminal className="w-4 h-4 text-cobalt-400" />
                  <span>TRANSMISSION PROTOCOL // INGEST_MSG</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400">ENCRYPTED // TLS 1.3</span>
              </div>

              {formSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Transmission Delivered</h3>
                  <p className="text-xs sm:text-sm text-text-secondary max-w-md mx-auto">
                    Your message has been logged. I will review your inquiry and follow up shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormSubmitted(false)}
                    className="mt-4 px-4 py-2 rounded-lg bg-obsidian-void border border-obsidian-border text-xs font-mono text-cobalt-400 hover:text-white transition-colors"
                  >
                    Send another dispatch
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-xs font-mono text-text-secondary block">
                        Identifier / Name <span className="text-cobalt-400">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleFormChange}
                        placeholder="Ada Lovelace"
                        className="w-full px-4 py-2.5 rounded-xl bg-obsidian-void border border-obsidian-border focus:border-cobalt-500 text-sm text-white placeholder-text-muted focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-mono text-text-secondary block">
                        Contact Email <span className="text-cobalt-400">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleFormChange}
                        placeholder="ada@domain.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-obsidian-void border border-obsidian-border focus:border-cobalt-500 text-sm text-white placeholder-text-muted focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="subject" className="text-xs font-mono text-text-secondary block">
                      Subject / Scope
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleFormChange}
                      placeholder="AI Systems Engineering Inquiry"
                      className="w-full px-4 py-2.5 rounded-xl bg-obsidian-void border border-obsidian-border focus:border-cobalt-500 text-sm text-white placeholder-text-muted focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs font-mono text-text-secondary block">
                      Payload / Message <span className="text-cobalt-400">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleFormChange}
                      placeholder="Outline your project scope, technical timeline, or collaboration parameters..."
                      className="w-full px-4 py-2.5 rounded-xl bg-obsidian-void border border-obsidian-border focus:border-cobalt-500 text-sm text-white placeholder-text-muted focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cobalt-600 hover:bg-cobalt-500 text-white text-xs font-medium tracking-wide transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] active:scale-[0.98] disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Transmitting...' : 'Dispatch Transmission'}</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
