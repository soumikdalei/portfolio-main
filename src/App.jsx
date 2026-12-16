import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './theme/ThemeContext';
import ErrorBoundary from './components/ErrorBoundary';
import NexusNavbar from './components/NexusNavbar';
import NexusHero from './components/NexusHero';
import NexusPhilosophy from './components/NexusPhilosophy';
import NexusUniverse from './components/NexusUniverse';
import PipelineSimulator from './components/PipelineSimulator';
import NexusCaseStudies from './components/NexusCaseStudies';
import NexusFieldNotes from './components/NexusFieldNotes';
import NexusLedger from './components/NexusLedger';
import NexusDossier from './components/NexusDossier';
import NexusTransmission from './components/NexusTransmission';
import NexusFooter from './components/NexusFooter';
import CommandPalette from './components/CommandPalette';
import NexusTerminal from './components/NexusTerminal';
import PrecisionCursor from './components/PrecisionCursor';

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <MotionConfig reducedMotion="user">
          <div className="relative min-h-screen bg-nexus-carbon text-nexus-white selection:bg-nexus-lime selection:text-nexus-ink">
            {/* Keyboard Accessibility Skip Link */}
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:px-4 focus:py-2 focus:bg-nexus-lime focus:text-nexus-ink focus:font-mono focus:text-xs focus:font-bold focus:rounded-lg"
            >
              Skip to main content
            </a>

            <PrecisionCursor />

            <CommandPalette
              isOpen={paletteOpen}
              onClose={() => setPaletteOpen(false)}
              onOpenTerminal={() => setTerminalOpen(true)}
            />

            <NexusTerminal
              isOpen={terminalOpen}
              onClose={() => setTerminalOpen(false)}
            />

            <NexusNavbar
              onOpenPalette={() => setPaletteOpen(true)}
              onOpenTerminal={() => setTerminalOpen(true)}
            />

            <main id="main-content">
              <NexusHero onOpenTerminal={() => setTerminalOpen(true)} />
              <NexusPhilosophy />
              <NexusUniverse />
              <PipelineSimulator />
              <NexusCaseStudies />
              <NexusFieldNotes />
              <NexusLedger />
              <NexusDossier />
              <NexusTransmission />
            </main>

            <NexusFooter onOpenTerminal={() => setTerminalOpen(true)} />
          </div>
        </MotionConfig>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
