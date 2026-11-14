import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Cpu, Sparkles, Server, Database, Layout, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

// System Topology Graph Definitions
const topologyNodes = [
  {
    id: 'ai-core',
    name: 'Applied Machine Learning',
    code: 'N01_AML',
    x: 20, // percentage
    y: 30,
    connections: ['genai', 'data'],
    description: 'Statistical modeling, deep learning architectures, gradient optimization, and model inference acceleration on specialized hardware.',
    tech: ['PyTorch', 'TensorFlow', 'CUDA', 'Hugging Face', 'Quantization'],
    linkedProject: 'proj-2',
    linkedProjectName: 'NeuralParse',
    latency: 'Sub-12ms inference'
  },
  {
    id: 'genai',
    name: 'Generative AI & Agentic Mesh',
    code: 'N02_AGENTS',
    x: 48,
    y: 20,
    connections: ['ai-core', 'backend', 'interface'],
    description: 'Multi-agent consensus execution loops, semantic retrieval augmentation (RAG), and deterministic validation harnesses for LLMs.',
    tech: ['LangChain', 'LlamaIndex', 'RAG Pipelines', 'Pydantic Guardrails', 'Fine-Tuning'],
    linkedProject: 'proj-1',
    linkedProjectName: 'OmniFlow',
    latency: '<180ms pipeline'
  },
  {
    id: 'backend',
    name: 'Distributed Systems & Microservices',
    code: 'N03_DIST',
    x: 75,
    y: 35,
    connections: ['genai', 'data', 'mlops'],
    description: 'High-throughput concurrent message passing, asynchronous task workers, and resilient fault-tolerant distributed consensus topologies.',
    tech: ['Python / FastAPI', 'Node.js', 'Go', 'gRPC / Protobuf', 'Redis Queues'],
    linkedProject: 'proj-3',
    linkedProjectName: 'AuraDB',
    latency: '50K QPS capacity'
  },
  {
    id: 'data',
    name: 'Data Engineering & Vector Engines',
    code: 'N04_DATA',
    x: 32,
    y: 72,
    connections: ['ai-core', 'backend', 'mlops'],
    description: 'Hybrid relational schemas, approximate nearest-neighbor vector indexes, WAL crash recovery, and real-time streaming ETL.',
    tech: ['PostgreSQL', 'Qdrant / ChromaDB', 'Redis', 'Kafka', 'RocksDB'],
    linkedProject: 'proj-3',
    linkedProjectName: 'AuraDB',
    latency: '8.4ms p99 query'
  },
  {
    id: 'interface',
    name: 'Frontend & Interaction Architecture',
    code: 'N05_UI',
    x: 60,
    y: 80,
    connections: ['genai', 'backend'],
    description: 'Precision digital craftsmanship, kinetic motion physics, accessible component architecture, and high-framerate real-time data visualization.',
    tech: ['React 18/19', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'WebGL'],
    linkedProject: 'proj-4',
    linkedProjectName: 'PulseGuard',
    latency: '60 FPS telemetry'
  },
  {
    id: 'mlops',
    name: 'Telemetry, Kernel & Infrastructure',
    code: 'N06_OPS',
    x: 85,
    y: 70,
    connections: ['backend', 'data'],
    description: 'Automated CI/CD pipelines, container orchestration, eBPF non-invasive kernel telemetry, and distributed tracing observability.',
    tech: ['Docker', 'Kubernetes', 'eBPF / Go', 'GitHub Actions', 'AWS / Cloud'],
    linkedProject: 'proj-4',
    linkedProjectName: 'PulseGuard',
    latency: '<1% CPU overhead'
  }
];

export default function SystemTopology() {
  const [selectedNode, setSelectedNode] = useState(topologyNodes[1]); // Default to GenAI
  const [hoveredNode, setHoveredNode] = useState(null);

  const activeNode = hoveredNode || selectedNode;

  return (
    <section id="topology" className="relative py-32 px-6 sm:px-10 bg-[#08080A] text-atelier-stark border-t border-atelier-ink-border overflow-hidden">
      
      {/* Background Blueprint Grid */}
      <div className="absolute inset-0 bg-schematic-grid pointer-events-none opacity-30" />

      <div className="max-w-[1400px] mx-auto relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-atelier-ink-border font-mono text-xs uppercase tracking-technical-wide text-atelier-muted">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-atelier-signal" />
            <span className="font-semibold text-atelier-stark">02 // SIGNATURE INTERACTIVE SYSTEM MAP</span>
          </div>
          <div>
            <span>TOPOLOGY // INTERCONNECTED_SUBSYSTEMS</span>
          </div>
        </div>

        {/* Section Intro */}
        <div className="max-w-3xl space-y-4">
          <span className="font-mono text-xs uppercase tracking-technical-wide text-atelier-signal font-semibold">
            [ ARCHITECTURAL GRAPH ]
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-display-tight text-white uppercase">
            Interactive Engineering Topology.
          </h2>
          <p className="text-sm sm:text-base text-atelier-muted leading-relaxed font-normal">
            Hover or select an engineering node to inspect its interconnectivity, latency SLA, production technology stack, and corresponding case study implementation.
          </p>
        </div>

        {/* The Interactive Topology Canvas + Inspector Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: The Visual Graph Canvas (8 cols) */}
          <div className="lg:col-span-8 relative aspect-[4/3] sm:aspect-[16/10] bg-atelier-ink-card border border-atelier-ink-border rounded-lg p-6 sm:p-10 overflow-hidden shadow-2xl flex items-center justify-center">
            
            {/* Architectural Caliper Marks */}
            <div className="absolute top-3 left-3 font-mono text-[10px] text-atelier-muted">TOPOLOGY_COORDS // MESH_06</div>
            <div className="absolute top-3 right-3 font-mono text-[10px] text-atelier-signal">LIVE_INTERACTIVE</div>
            <div className="absolute bottom-3 left-3 font-mono text-[10px] text-atelier-muted">LATENCY_SLA: VERIFIED</div>
            <div className="absolute bottom-3 right-3 font-mono text-[10px] text-atelier-muted">CLICK_NODE_TO_INSPECT</div>

            {/* SVG Connecting Vector Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {topologyNodes.map((node) => {
                return node.connections.map((targetId) => {
                  const target = topologyNodes.find((n) => n.id === targetId);
                  if (!target) return null;

                  const isConnectedToActive =
                    activeNode.id === node.id ||
                    activeNode.id === target.id ||
                    (activeNode.connections.includes(node.id) && activeNode.connections.includes(target.id));

                  return (
                    <line
                      key={`${node.id}-${target.id}`}
                      x1={`${node.x}%`}
                      y1={`${node.y}%`}
                      x2={`${target.x}%`}
                      y2={`${target.y}%`}
                      stroke={isConnectedToActive ? '#FF4400' : 'rgba(255, 255, 255, 0.12)'}
                      strokeWidth={isConnectedToActive ? '1.5' : '1'}
                      strokeDasharray={isConnectedToActive ? '4 3' : 'none'}
                      className="transition-all duration-300"
                    />
                  );
                });
              })}
            </svg>

            {/* Interactive Graph Nodes */}
            {topologyNodes.map((node) => {
              const isSelected = activeNode.id === node.id;
              const isConnected = activeNode.connections.includes(node.id);

              return (
                <div
                  key={node.id}
                  style={{
                    left: `${node.x}%`,
                    top: `${node.y}%`,
                  }}
                  onMouseEnter={() => setHoveredNode(node)}
                  onMouseLeave={() => setHoveredNode(null)}
                  onClick={() => setSelectedNode(node)}
                  className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-20"
                >
                  {/* Concentric Node Rings */}
                  <div
                    className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isSelected
                        ? 'bg-atelier-signal text-white shadow-[0_0_30px_rgba(255,68,0,0.6)] scale-110'
                        : isConnected
                        ? 'bg-atelier-ink-elevated border border-atelier-signal/60 text-atelier-signal scale-105'
                        : 'bg-atelier-ink-elevated border border-atelier-ink-border text-atelier-stark group-hover:border-atelier-stark'
                    }`}
                  >
                    <span className="font-mono text-[10px] sm:text-xs font-bold tracking-tight">
                      {node.code.split('_')[0]}
                    </span>

                    {/* Outer animated radar ring for selected */}
                    {isSelected && (
                      <span className="absolute inset-0 rounded-full border border-atelier-signal animate-ping opacity-50" />
                    )}
                  </div>

                  {/* Node Label Tooltip */}
                  <div
                    className={`absolute left-1/2 -translate-x-1/2 top-full mt-2 font-mono text-[10px] sm:text-xs whitespace-nowrap px-2 py-0.5 rounded transition-all duration-200 pointer-events-none ${
                      isSelected
                        ? 'bg-atelier-signal text-white font-semibold'
                        : 'bg-black/90 text-atelier-muted group-hover:text-atelier-stark'
                    }`}
                  >
                    {node.name}
                  </div>
                </div>
              );
            })}

          </div>

          {/* Right: Telemetry Inspection Panel (4 cols) */}
          <div className="lg:col-span-4 bg-atelier-ink-card border border-atelier-ink-border rounded-lg p-6 sm:p-8 space-y-6 shadow-2xl font-mono">
            
            <div className="flex items-center justify-between pb-4 border-b border-atelier-ink-border text-xs">
              <span className="text-atelier-muted">INSPECTION // {activeNode.code}</span>
              <span className="text-atelier-signal font-bold">{activeNode.latency}</span>
            </div>

            {/* Title & Description */}
            <div>
              <span className="text-[10px] text-atelier-signal uppercase tracking-technical-wide block mb-1">
                Selected Domain
              </span>
              <h3 className="text-xl font-bold font-sans text-white">
                {activeNode.name}
              </h3>
              <p className="mt-3 text-xs sm:text-sm font-sans text-atelier-muted leading-relaxed">
                {activeNode.description}
              </p>
            </div>

            {/* Stack Badges */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase text-atelier-muted tracking-wider block">
                Deployed Technologies:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeNode.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-1 bg-atelier-ink-elevated border border-atelier-ink-border text-atelier-stark text-[11px]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Connected Subsystems */}
            <div className="space-y-2 pt-2 border-t border-atelier-ink-border text-xs">
              <span className="text-[10px] uppercase text-atelier-muted tracking-wider block">
                Connected Nodes:
              </span>
              <div className="flex flex-wrap gap-2 text-atelier-signal">
                {activeNode.connections.map((connId) => {
                  const target = topologyNodes.find((n) => n.id === connId);
                  return (
                    <button
                      key={connId}
                      type="button"
                      onClick={() => setSelectedNode(target)}
                      className="hover:underline text-[11px] flex items-center gap-1"
                    >
                      <span>→</span>
                      <span>{target?.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Linked Flagship Case Study */}
            <div className="p-4 bg-atelier-ink-elevated border border-atelier-ink-border space-y-2">
              <span className="text-[10px] text-atelier-muted uppercase tracking-wider block">
                Implemented in Flagship Case Study:
              </span>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold font-sans text-white">
                  {activeNode.linkedProjectName}
                </span>
                <a
                  href="#works"
                  className="inline-flex items-center gap-1 text-xs text-atelier-signal hover:underline"
                >
                  <span>Inspect</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
