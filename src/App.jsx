import React from 'react';
import AmbientBackground from './components/AmbientBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Expertise from './components/Expertise';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-obsidian-void text-text-primary selection:bg-cobalt-500/30 selection:text-white">
      {/* Dynamic Background Effects */}
      <AmbientBackground />

      {/* Global Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main id="main-content" className="relative z-10">
        <Hero />
        <About />
        <Expertise />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <ResumeSection />
        <Contact />
      </main>

      {/* Grounded Terminal Footer */}
      <Footer />
    </div>
  );
}
