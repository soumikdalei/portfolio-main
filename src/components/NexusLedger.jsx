import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { fadeUpVariant } from '../utils/motion';

export default function NexusLedger() {
  const { workExperience, experience, education } = portfolioData;

  return (
    <section id="ledger" className="relative py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-10 atmospheric-paper text-nexus-paper-text border-t border-nexus-paper-border overflow-hidden">
      <div className="absolute inset-0 bg-schematic-grid-light pointer-events-none opacity-40" />

      <div className="max-w-[1440px] mx-auto relative z-10 space-y-16">
        
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-nexus-paper-border font-mono text-xs uppercase tracking-technical-wide text-nexus-paper-secondary">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-nexus-paper-text" />
            <span className="font-bold text-nexus-paper-text">06 — Work Experience &amp; Education</span>
          </div>
          <div>
            <span>Professional &amp; Academic Record</span>
          </div>
        </div>

        <div className="max-w-4xl space-y-3">
          <span className="font-mono text-xs uppercase tracking-technical-wide text-nexus-paper-secondary font-semibold">
            Work &amp; Background
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-display-tight text-nexus-paper-text leading-tight">
            Professional experience &amp; engineering lineage.
          </h2>
          <p className="text-sm sm:text-base text-nexus-paper-secondary leading-relaxed font-normal font-sans max-w-2xl">
            Enterprise AI engineering at Dimension Digital Controllers Pvt. Ltd. (DDCPL), technical hackathon and research milestones, and Computer Science education.
          </p>
        </div>

        {/* SECTION A: PROFESSIONAL WORK EXPERIENCE */}
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-2 border-b border-nexus-paper-border font-mono text-xs uppercase tracking-technical-wide text-nexus-paper-muted">
            <span className="flex items-center gap-2 text-nexus-paper-text font-bold">
              <Briefcase className="w-3.5 h-3.5" />
              Professional Work Experience
            </span>
            <span>Current Position</span>
          </div>

          <div className="space-y-6">
            {workExperience.map((job) => (
              <motion.div
                key={job.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={fadeUpVariant}
                className="relative p-7 sm:p-10 bg-white border-2 border-nexus-paper-text rounded-2xl space-y-6 shadow-md overflow-hidden"
              >
                {/* Left Accent Stripe */}
                <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-nexus-lime" />

                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-nexus-paper-border">
                  <div>
                    <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-nexus-paper-text text-white font-mono text-[10px] uppercase tracking-wider mb-3">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-nexus-lime opacity-80" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-nexus-lime" />
                      </span>
                      <span>Current Role</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold font-sans text-nexus-paper-text">
                      {job.role}
                    </h3>
                    <div className="font-mono text-sm sm:text-base text-nexus-paper-secondary font-semibold mt-1">
                      {job.company}
                    </div>
                  </div>

                  <div className="font-mono text-xs text-nexus-paper-muted sm:text-right shrink-0">
                    <div className="font-bold text-nexus-paper-text">{job.period}</div>
                    <div className="mt-0.5">{job.location}</div>
                  </div>
                </div>

                <p className="text-sm sm:text-base font-sans text-nexus-paper-secondary leading-relaxed max-w-3xl">
                  {job.summary}
                </p>

                <div className="space-y-2.5">
                  <span className="font-mono text-[10px] uppercase text-nexus-paper-muted tracking-wider block">
                    Core Responsibilities &amp; Engineering Scope
                  </span>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 font-sans text-xs sm:text-sm text-nexus-paper-text">
                    {job.contributions.map((c, cIdx) => (
                      <li
                        key={cIdx}
                        className="flex items-start gap-2.5 p-3.5 rounded-xl bg-nexus-paper-surface/70 border border-nexus-paper-border"
                      >
                        <span className="text-nexus-paper-text font-bold font-mono shrink-0">→</span>
                        <span className="text-nexus-paper-secondary leading-relaxed">{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-nexus-paper-border font-mono text-xs">
                  {job.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 bg-nexus-paper-surface border border-nexus-paper-border text-nexus-paper-text text-[11px] rounded font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* SECTION B: ENGINEERING HIGHLIGHTS & RESEARCH */}
        <div className="space-y-8 pt-2">
          <div className="font-mono text-xs uppercase tracking-technical-wide text-nexus-paper-muted pb-2 border-b border-nexus-paper-border">
            Key Engineering &amp; Research Highlights
          </div>

          <div className="space-y-6">
            {experience.map((item, idx) => (
              <motion.div
                key={item.id}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={fadeUpVariant}
                className="p-7 sm:p-9 bg-white border border-nexus-paper-border hover:border-nexus-paper-text transition-colors duration-200 rounded-2xl space-y-5 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-nexus-paper-border">
                  <div>
                    <span className="font-mono text-[11px] text-nexus-paper-muted uppercase block mb-1">
                      Highlight 0{idx + 1}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold font-sans text-nexus-paper-text">
                      {item.role}
                    </h3>
                    <div className="font-mono text-sm text-nexus-paper-secondary font-medium mt-0.5">
                      {item.company}
                    </div>
                  </div>

                  <div className="font-mono text-xs text-nexus-paper-muted sm:text-right">
                    <div className="font-bold text-nexus-paper-text">{item.period}</div>
                    <div>{item.location}</div>
                  </div>
                </div>

                <p className="text-sm sm:text-base font-sans text-nexus-paper-secondary leading-relaxed">
                  {item.summary}
                </p>

                <div className="space-y-2 pt-1">
                  <span className="font-mono text-[10px] uppercase text-nexus-paper-muted tracking-wider block">
                    Technical Contributions
                  </span>
                  <ul className="space-y-2 font-sans text-xs sm:text-sm text-nexus-paper-secondary">
                    {item.contributions.map((c, cIdx) => (
                      <li key={cIdx} className="flex items-start gap-2.5">
                        <span className="text-nexus-paper-text font-bold font-mono">→</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-nexus-paper-border font-mono text-xs">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 bg-nexus-paper-surface border border-nexus-paper-border text-nexus-paper-text text-[11px] rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* SECTION C: EDUCATION */}
        <div className="space-y-6 pt-4">
          <div className="font-mono text-xs uppercase tracking-technical-wide text-nexus-paper-muted pb-2 border-b border-nexus-paper-border">
            Education
          </div>

          <div className="space-y-6">
            {education.map((item) => (
              <motion.div
                key={item.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={fadeUpVariant}
                className="p-7 sm:p-9 bg-white border border-nexus-paper-border rounded-2xl space-y-4 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-nexus-paper-border">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold font-sans text-nexus-paper-text">
                      {item.degree}
                    </h3>
                    <div className="font-mono text-sm text-nexus-paper-text font-semibold mt-0.5">
                      {item.institution}
                    </div>
                  </div>

                  <div className="font-mono text-xs text-nexus-paper-muted sm:text-right">
                    <div className="font-bold text-nexus-paper-text">{item.period}</div>
                    <div>{item.location}</div>
                  </div>
                </div>

                {item.honors && (
                  <div className="inline-block px-3 py-1 bg-black/5 border border-black/15 text-black font-mono text-xs font-semibold rounded">
                    {item.honors}
                  </div>
                )}

                {item.focus && (
                  <p className="text-sm font-sans text-nexus-paper-secondary leading-relaxed">
                    {item.focus}
                  </p>
                )}

                {item.coursework && item.coursework.length > 0 && (
                  <div className="pt-2">
                    <span className="font-mono text-[10px] uppercase text-nexus-paper-muted tracking-wider block mb-2">
                      Relevant Focus Areas
                    </span>
                    <div className="flex flex-wrap gap-2 font-mono text-xs">
                      {item.coursework.map((course) => (
                        <span
                          key={course}
                          className="px-2.5 py-1 bg-nexus-paper-surface border border-nexus-paper-border text-nexus-paper-text text-[11px] rounded"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
