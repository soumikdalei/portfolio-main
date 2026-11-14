import React, { useState, useEffect } from 'react';
import NexusNavbar from './components/NexusNavbar';
import NexusHero from './components/NexusHero';
import NexusPhilosophy from './components/NexusPhilosophy';
import NexusUniverse from './components/NexusUniverse';
import NexusCaseStudies from './components/NexusCaseStudies';
import NexusFieldNotes from './components/NexusFieldNotes';
import NexusLedger from './components/NexusLedger';
import NexusDossier from './components/NexusDossier';
import NexusTransmission from './components/NexusTransmission';
import NexusFooter from './components/NexusFooter';
import CommandPalette from './components/CommandPalette';
import NexusTerminal from './components/NexusTerminal';

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  // Global Keyboard Listener for Cmd/Ctrl + K and Esc
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-nexus-carbon text-nexus-white selection:bg-nexus-lime selection:text-black">
      
      {/* Global Interactive Command Palette (Cmd + K) */}
      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      {/* Global Interactive Engineering Terminal (CLI) */}
      <NexusTerminal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      {/* Top Navigation Matrix */}
      <NexusNavbar
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      {/* Main Experience Stream */}
      <main id="main-content">
        {/* 00 // The Signature Hero with 3D Kinetic Artifact */}
        <NexusHero onOpenTerminal={() => setTerminalOpen(true)} />

        {/* 01 // Warm Raw Ivory Editorial Thesis */}
        <NexusPhilosophy />

        {/* 02 // Interactive Engineering Universe */}
        <NexusUniverse />

        {/* 03 // Flagship Systems Case Studies */}
        <NexusCaseStudies />

        {/* 04 // Field Notes & Engineering Journal */}
        <NexusFieldNotes />

        {/* 05 // Chronological Ledger (Experience & Academics in Warm Raw Ivory) */}
        <NexusLedger />

        {/* 06 // Verified Credentials & Dossier Download Engine */}
        <NexusDossier />

        {/* 07 // Transmission Chamber (Contact & Ingestion) */}
        <NexusTransmission />
      </main>

      {/* Grounded Monospace Footer */}
      <NexusFooter onOpenTerminal={() => setTerminalOpen(true)} />

    </div>
  );
}
