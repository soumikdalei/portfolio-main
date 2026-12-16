import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { modalScaleVariant } from '../utils/motion';

export default function NexusTerminal({ isOpen, onClose }) {
  const [history, setHistory] = useState([
    { type: 'system', text: 'SOUMIK DALEI // PORTFOLIO CLI' },
    { type: 'system', text: 'Type "help" to display available diagnostic commands.' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 50);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    const newHistory = [...history, { type: 'user', text: `guest@nexus:~$ ${inputVal}` }];

    switch (cmd) {
      case 'help':
        newHistory.push({
          type: 'output',
          text: `AVAILABLE COMMANDS:
  help        - List all available terminal instructions
  about       - Display engineering philosophy & narrative
  work        - Show current position at DDCPL
  skills      - Query active engineering capabilities taxonomy
  projects    - List featured & CV projects
  fieldnotes  - Read architectural breakdowns
  resume      - Download official candidate dossier (PDF)
  contact     - Reveal direct transmission channels
  clear       - Purge terminal buffer
  exit        - Close terminal interface`
        });
        break;

      case 'work':
        newHistory.push({
          type: 'output',
          text: portfolioData.workExperience
            .map(
              (w) =>
                `${w.role} @ ${w.company} (${w.period})\n` +
                w.contributions.map((c) => `  - ${c}`).join('\n')
            )
            .join('\n\n')
        });
        break;

      case 'about':
        newHistory.push({
          type: 'output',
          text: `CANDIDATE: ${portfolioData.personal.name}
TITLE:     ${portfolioData.personal.title}
STATUS:    ${portfolioData.personal.status.label}
THESIS:    "${portfolioData.about.philosophy}"
NARRATIVE: ${portfolioData.about.narrative[0]}`
        });
        break;

      case 'skills':
        newHistory.push({
          type: 'output',
          text: `TOPOLOGY DOMAINS:
${portfolioData.nexusDomains.map((d) => `  * [${d.code}] ${d.name} (${d.sla})`).join('\n')}`
        });
        break;

      case 'projects':
        newHistory.push({
          type: 'output',
          text: `FLAGSHIP CASE STUDIES:
${portfolioData.projects.map((p, i) => `  [0${i + 1}] ${p.title} // ${p.tagline}`).join('\n')}`
        });
        break;

      case 'fieldnotes':
        newHistory.push({
          type: 'output',
          text: `ENGINEERING FIELD NOTES:
${portfolioData.fieldNotes.map((n) => `  - ${n.title} (${n.date} · ${n.readTime})`).join('\n')}`
        });
        break;

      case 'resume':
        newHistory.push({
          type: 'output',
          text: `[SYS] Delivering ${portfolioData.personal.resume.fileName} (${portfolioData.personal.resume.fileSize})...`
        });
        const link = document.createElement('a');
        link.href = portfolioData.personal.resume.url;
        link.download = portfolioData.personal.resume.fileName;
        link.click();
        break;

      case 'contact':
        newHistory.push({
          type: 'output',
          text: `CONTACT CHANNELS:
  Email:    ${portfolioData.personal.contact.email}
  Phone:    ${portfolioData.personal.contact.phone}
  GitHub:   ${portfolioData.personal.contact.github}
  LinkedIn: ${portfolioData.personal.contact.linkedin}
  Location: ${portfolioData.personal.status.location}`
        });
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      case 'exit':
        onClose();
        setInputVal('');
        return;

      default:
        newHistory.push({
          type: 'error',
          text: `Command not recognized: "${cmd}". Type "help" for a list of system commands.`
        });
        break;
    }

    setHistory(newHistory);
    setInputVal('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm"
          />

          {/* Window */}
          <motion.div
            variants={modalScaleVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative w-full max-w-3xl bg-nexus-ink border border-nexus-border rounded-2xl shadow-2xl overflow-hidden font-mono text-xs z-10 flex flex-col h-[75dvh] max-h-[520px]"
          >
            {/* Window Title Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-nexus-surface border-b border-nexus-border select-none">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80 cursor-pointer" onClick={onClose} />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-[11px] text-nexus-muted ml-2">
                  guest@nexus-engine:~ (zsh)
                </span>
              </div>

              <div className="flex items-center gap-2 text-nexus-muted">
                <span className="text-[10px] text-nexus-lime font-bold">TTY_01 ACTIVE</span>
                <button type="button" onClick={onClose} className="hover:text-white p-1">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Terminal Buffer */}
            <div className="flex-1 p-4 overflow-y-auto space-y-2 select-text bg-nexus-footer">
              {history.map((line, idx) => (
                <div
                  key={idx}
                  className={`leading-relaxed whitespace-pre-wrap ${
                    line.type === 'system'
                      ? 'text-nexus-muted'
                      : line.type === 'user'
                      ? 'text-nexus-white font-semibold'
                      : line.type === 'error'
                      ? 'text-rose-400'
                      : 'text-nexus-lime font-medium'
                  }`}
                >
                  {line.text}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input Line */}
            <form onSubmit={handleCommand} className="flex items-center gap-2 px-4 py-3 bg-nexus-surface border-t border-nexus-border">
              <span className="text-nexus-lime font-bold select-none">guest@soumik:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                className="flex-1 bg-transparent text-nexus-white focus:outline-none"
                placeholder="type a command ('help')..."
                autoFocus
              />
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
