import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import SystemTopology from './components/SystemTopology';
import CaseStudies from './components/CaseStudies';
import TimelineLedger from './components/TimelineLedger';
import DossierPortal from './components/DossierPortal';
import Transmission from './components/Transmission';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#08080A] text-[#F7F7F8] selection:bg-[#FF4400] selection:text-white">
      {/* Top Header Rail */}
      <Navbar />

      {/* Main Experience Stream */}
      <main id="main-content">
        {/* 00 // Hero Atelier Experience */}
        <Hero />

        {/* 01 // Warm Ivory Editorial Thesis */}
        <Philosophy />

        {/* 02 // Signature Interactive System Map */}
        <SystemTopology />

        {/* 03 // Flagship Case Studies */}
        <CaseStudies />

        {/* 04 // Chronological Ledger (Experience & Academics in Warm Ivory) */}
        <TimelineLedger />

        {/* 05 // Verified Credentials & Dossier Download Engine */}
        <DossierPortal />

        {/* 06 // Transmission Chamber (Contact & Ingestion) */}
        <Transmission />
      </main>

      {/* Grounded Monospace Footer */}
      <Footer />
    </div>
  );
}
