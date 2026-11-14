import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Cpu, Layers, Sparkles, Database, Server, Cloud, Shield, CheckCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

// Coordinates for the 8 domains in percentage (x, y)
const domainCoordinates = {
  'ai-core': { x: 18, y: 28, connects: ['genai', 'rag', 'data'] },
  'genai': { x: 42, y: 18, connects: ['ai-core', 'rag', 'security', 'fullstack'] },
  'rag': { x: 68, y: 24, connects: ['genai', 'data', 'backend'] },
  'backend': { x: 84, y: 46, connects: ['rag', 'data', 'cloud'] },
  'cloud': { x: 74, y: 78, connects: ['backend', 'security', 'data'] },
  'security': { x: 48, y: 84, connects: ['cloud', 'fullstack', 'genai'] },
  'fullstack': { x: 22, y: 72, connects: ['security', 'ai-core', 'genai'] },
  'data': { x: 50, y: 50, connects: ['ai-core', 'rag', 'backend', 'cloud'] }, // Center Hub
};

export default function NexusUniverse() {
  const { nexusDomains } = portfolioData;
  const [selectedId, setSelectedId] = useState('genai');
  const [hoveredId, setHoveredId] = useState(null);

  const activeId = hoveredId || selectedId;
  const activeDomain = nexusDomains.find((d) => d.id === activeId) || nexusDomains[1];
  const activeCoords = domainCoordinates[activeId] || { x: 50, y: 50, connects: [] };

  return (
    <section id="universe" className="relative py-32 px-6 sm:px-10 bg-nexus-carbon text-nexus-white border-t border-nexus-border overflow-hidden">
      
      {/* Background Spatial Grid */}
      <div className="absolute inset-0 bg-schematic-grid pointer-events-none opacity-20" />

      {/* Atmospheric Ambient Bloom */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[500px] h-[500px] bg-nexus-lime/[0.03] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-nexus-border font-mono text-xs uppercase tracking-technical-wide text-nexus-muted">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-nexus-lime" />
            <span className="font-bold text-nexus-white">02 // INTERACTIVE ENGINEERING UNIVERSE</span>
          </div>
          <div>
            <span>SYSTEM_TOPOLOGY // 8_INTERCONNECTED_DOMAINS</span>
          </div>
        </div>

        {/* Section Headline */}
        <div className="max-w-4xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-technical-wide text-nexus-lime font-bold">
            [ ARCHITECTURAL GRAPH & DEPENDENCY MAP ]
          </span>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-display-tight text-nexus-white uppercase leading-tight">
            Interconnected Engineering Capabilities.
          </h2>
          <p className="text-sm sm:text-base text-nexus-muted leading-relaxed font-normal max-w-2xl font-sans">
            Explore how applied ML foundations, agentic orchestrations, high-concurrency microservices, and in-memory vector stores converge into unified production systems.
          </p>
        </div>

        {/* The Graph Matrix & Inspector Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: The Visual Vector Node Graph (8 cols) */}
          <div className="lg:col-span-8 relative aspect-[4/3] sm:aspect-[16/10] bg-nexus-surface border border-nexus-border rounded-2xl p-6 sm:p-10 overflow-hidden shadow-2xl flex items-center justify-center">
            
            {/* Architectural Caliper Marks */}
            <div className="absolute top-3 left-3 font-mono text-[10px] text-nexus-muted">UNIVERSE_COORD // NODE_8_MESH</div>
            <div className="absolute top-3 right-3 font-mono text-[10px] text-nexus-lime font-semibold">INTERACTIVE_GRAPH</div>
            <div className="absolute bottom-3 left-3 font-mono text-[10px] text-nexus-muted">STATUS: VERIFIED PRODUCTION</div>
            <div className="absolute bottom-3 right-3 font-mono text-[10px] text-nexus-muted">SELECT_NODE_TO_INSPECT</div>

            {/* SVG Connecting Flux Vectors */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {Object.entries(domainCoordinates).map(([sourceId, sourceData]) => {
                return sourceData.connects.map((targetId) => {
                  const targetData = domainCoordinates[targetId];
                  if (!targetData) return null;

                  const isConnectedToActive =
                    activeId === sourceId ||
                    activeId === targetId ||
                    (activeCoords.connects.includes(sourceId) && activeCoords.connects.includes(targetId));

                  return (
                    <line
                      key={`${sourceId}-${targetId}`}
                      x1={`${sourceData.x}%`}
                      y1={`${sourceData.y}%`}
                      x2={`${targetData.x}%`}
                      y2={`${targetData.y}%`}
                      stroke={isConnectedToActive ? '#CCFF00' : 'rgba(255, 255, 255, 0.12)'}
                      strokeWidth={isConnectedToActive ? '1.5' : '1'}
                      strokeDasharray={isConnectedToActive ? '4 3' : 'none'}
                      className="transition-all duration-300"
                    />
                  );
                });
              })}
            </svg>

            {/* Interactive Domain Nodes */}
            {nexusDomains.map((domain) => {
              const coords = domainCoordinates[domain.id] || { x: 50, y: 50, connects: [] };
              const isSelected = activeId === domain.id;
              const isConnected = activeCoords.connects.includes(domain.id);

              return (
                <div
                  key={domain.id}
                  style={{
                    left: `${coords.x}%`,
                    top: `${coords.y}%`,
                  }}
                  onMouseEnter={() => setHoveredId(domain.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setSelectedId(domain.id)}
                  className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20"
                >
                  {/* Concentric Node */}
                  <div
                    className={`relative w-11 h-11 sm:w-13 sm:h-13 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isSelected
                        ? 'bg-nexus-lime text-black font-bold shadow-[0_0_30px_rgba(204,255,0,0.7)] scale-110'
                        : isConnected
                        ? 'bg-nexus-elevated border border-nexus-lime/70 text-nexus-lime scale-105'
                        : 'bg-nexus-elevated border border-nexus-border text-nexus-white group-hover:border-white'
                    }`}
                  >
                    <span className="font-mono text-[9px] sm:text-[10px] font-bold tracking-tight">
                      {domain.code.split('_')[0]}
                    </span>

                    {/* Outer animated radar pulse */}
                    {isSelected && (
                      <span className="absolute inset-0 rounded-full border border-nexus-lime animate-ping opacity-60" />
                    )}
                  </div>

                  {/* Tooltip */}
                  <div
                    className={`absolute left-1/2 -translate-x-1/2 top-full mt-2 font-mono text-[10px] whitespace-nowrap px-2 py-0.5 rounded transition-all duration-200 pointer-events-none ${
                      isSelected
                        ? 'bg-nexus-lime text-black font-bold'
                        : 'bg-black/90 text-nexus-muted group-hover:text-white'
                    }`}
                  >
                    {domain.name.split(' ')[0]}
                  </div>
                </div>
              );
            })}

          </div>

          {/* Right: Telemetry Inspection Panel (4 cols) */}
          <div className="lg:col-span-4 bg-nexus-surface border border-nexus-border rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl font-mono">
            
            <div className="flex items-center justify-between pb-4 border-b border-nexus-border text-xs">
              <span className="text-nexus-muted">DOMAIN // {activeDomain.code}</span>
              <span className="text-nexus-lime font-bold">{activeDomain.sla}</span>
            </div>

            {/* Title & Classification */}
            <div>
              <span className="text-[10px] text-nexus-lime uppercase tracking-technical-wide block mb-1">
                {activeDomain.category}
              </span>
              <h3 className="text-xl font-bold font-sans text-nexus-white">
                {activeDomain.name}
              </h3>
              <p className="mt-3 text-xs sm:text-sm font-sans text-nexus-muted leading-relaxed">
                {activeDomain.description}
              </p>
            </div>

            {/* Deployed Technologies */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase text-nexus-muted tracking-wider block">
                Deployed Stack:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeDomain.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 bg-nexus-elevated border border-nexus-border text-nexus-white text-[11px] rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Linked Case Study */}
            <div className="p-4 bg-nexus-elevated border border-nexus-border space-y-2 rounded-xl">
              <span className="text-[10px] text-nexus-muted uppercase tracking-wider block">
                Implemented in Flagship Project:
              </span>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold font-sans text-white">
                  {activeDomain.linkedProjectName}
                </span>
                <a
                  href="#works"
                  className="inline-flex items-center gap-1 text-xs text-nexus-lime hover:underline"
                >
                  <span>Explore</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Connected Nodes List */}
            <div className="pt-2 border-t border-nexus-border space-y-2">
              <span className="text-[10px] text-nexus-muted uppercase tracking-wider block">
                Interconnected Subsystems:
              </span>
              <div className="flex flex-wrap gap-2 text-nexus-lime text-[11px]">
                {activeCoords.connects.map((connId) => {
                  const target = nexusDomains.find((d) => d.id === connId);
                  if (!target) return null;
                  return (
                    <button
                      key={connId}
                      type="button"
                      onClick={() => setSelectedId(connId)}
                      className="hover:underline flex items-center gap-1 bg-black/50 px-2 py-0.5 rounded border border-white/[0.04]"
                    >
                      <span>→</span>
                      <span>{target.name.split(' ')[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
