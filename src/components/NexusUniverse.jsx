import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, RotateCcw, Zap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { ForcePhysicsSimulation } from '../physics/forceGraph';
import { useTheme } from '../theme/ThemeContext';

const graphEdges = [
  { source: 'genai', target: 'backend', length: 165 },
  { source: 'genai', target: 'data', length: 165 },
  { source: 'genai', target: 'ai-core', length: 175 },
  { source: 'genai', target: 'fullstack', length: 175 },
  { source: 'ai-core', target: 'rag', length: 160 },
  { source: 'ai-core', target: 'cloud', length: 175 },
  { source: 'backend', target: 'data', length: 160 },
  { source: 'backend', target: 'fullstack', length: 165 },
  { source: 'backend', target: 'security', length: 165 },
  { source: 'backend', target: 'cloud', length: 175 },
  { source: 'data', target: 'rag', length: 165 },
  { source: 'data', target: 'security', length: 175 },
  { source: 'fullstack', target: 'security', length: 165 },
  { source: 'rag', target: 'cloud', length: 170 },
];

export default function NexusUniverse() {
  const { nexusDomains } = portfolioData;
  const { palette } = useTheme();
  const paletteRef = useRef(palette);
  useEffect(() => {
    paletteRef.current = palette;
  }, [palette]);

  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const simRef = useRef(null);
  const spawnRippleRef = useRef(null);

  const [selectedId, setSelectedId] = useState('genai');
  const [hoveredId, setHoveredId] = useState(null);
  const [kineticEnergy, setKineticEnergy] = useState('0.00');

  const activeId = hoveredId || selectedId;
  const activeDomain = nexusDomains.find((d) => d.id === activeId) || nexusDomains[0];

  const connectedIds = graphEdges
    .filter((e) => e.source === activeId || e.target === activeId)
    .map((e) => (e.source === activeId ? e.target : e.source));

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const setupSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { width: rect.width, height: rect.height };
    };

    const initialBounds = setupSize();
    const isNarrow = initialBounds.width < 480;
    const simNodes = nexusDomains.map((d) => ({
      id: d.id,
      label: d.name.split(/[,&]/)[0].trim(),
      code: d.code.split('_')[0],
      radius: isNarrow ? 20 : 26,
      mass: d.id === 'genai' || d.id === 'backend' ? 1.35 : 1.0,
      focusBlend: d.id === 'genai' ? 1 : 0,
      neighborBlend: 0,
    }));

    const sim = new ForcePhysicsSimulation(simNodes, graphEdges, initialBounds, {
      padding: isNarrow ? 46 : 70,
      restLength: isNarrow ? Math.min(130, initialBounds.width * 0.34) : 178,
      repulsionStrength: isNarrow ? 34000 : 64000,
    });
    simRef.current = sim;

    for (let i = 0; i < 65; i++) sim.step(1);

    const pulses = graphEdges.map((e, idx) => ({
      edge: e,
      t: (idx * 0.13) % 1,
      speed: 0.0065 + (idx % 4) * 0.0016,
      reverse: idx % 2 === 1,
    }));

    const ripples = [];
    spawnRippleRef.current = (x, y, maxR = 135) => {
      if (prefersReduced) return;
      ripples.push({ x, y, r: 16, maxR, alpha: 0.9 });
    };

    let frameId;
    let frameCount = 0;
    let activeHoverLocal = null;
    let activeSelectLocal = selectedId;

    const getCanvasPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const findNodeAt = (x, y) => {
      for (let i = sim.nodes.length - 1; i >= 0; i--) {
        const n = sim.nodes[i];
        const dx = n.x - x;
        const dy = n.y - y;
        if (dx * dx + dy * dy <= (n.radius + 14) ** 2) {
          return n;
        }
      }
      return null;
    };

    const onPointerDown = (e) => {
      const pos = getCanvasPos(e);
      const hit = findNodeAt(pos.x, pos.y);
      if (hit) {
        sim.startDrag(hit.id);
        activeSelectLocal = hit.id;
        setSelectedId(hit.id);
        spawnRippleRef.current?.(hit.x, hit.y, 110);
        canvas.setPointerCapture?.(e.pointerId);
      }
    };

    const onPointerMove = (e) => {
      const pos = getCanvasPos(e);
      sim.setPointer(pos.x, pos.y, true);
      const hit = findNodeAt(pos.x, pos.y);
      const nextHover = hit ? hit.id : null;
      if (nextHover !== activeHoverLocal) {
        activeHoverLocal = nextHover;
        setHoveredId(nextHover);
      }
      canvas.style.cursor = sim.draggedNodeId ? 'grabbing' : hit ? 'grab' : 'default';
    };

    const onPointerUp = (e) => {
      sim.endDrag();
      canvas.releasePointerCapture?.(e.pointerId);
    };

    const onPointerLeave = () => {
      sim.setPointer(-9999, -9999, false);
      sim.endDrag();
      activeHoverLocal = null;
      setHoveredId(null);
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);

    const handleResize = () => {
      const bounds = setupSize();
      const narrow = bounds.width < 480;
      sim.padding = narrow ? 46 : 70;
      sim.restLength = narrow ? Math.min(130, bounds.width * 0.34) : 178;
      sim.repulsionStrength = narrow ? 34000 : 64000;
      for (const n of sim.nodes) {
        n.radius = narrow ? 20 : 26;
      }
      sim.resize(bounds.width, bounds.height);
    };
    window.addEventListener('resize', handleResize);

    const evalQuad = (ax, ay, cx, cy, bx, by, t) => {
      const u = 1 - t;
      return {
        x: u * u * ax + 2 * u * t * cx + t * t * bx,
        y: u * u * ay + 2 * u * t * cy + t * t * by,
      };
    };

    const render = (now) => {
      frameId = requestAnimationFrame(render);
      if (document.hidden) return;

      if (!prefersReduced) {
        sim.step(1);
      }

      const pTheme = paletteRef.current;
      const accentRgb = pTheme.rgb.accent.replaceAll(' ', ',');
      const whiteRgb = pTheme.rgb.white.replaceAll(' ', ',');
      // Stark Repulsor Cyan core + Accent metallic housing
      const repulsorRgb = '56, 189, 248';
      const repulsorCoreHex = '#E0F2FE';

      const { width, height } = sim.bounds;
      ctx.clearRect(0, 0, width, height);

      const currentFocus = activeHoverLocal || activeSelectLocal;

      // 0. Stark HUD Calibration Backdrop (Concentric Range Rings + Radial Ticks)
      ctx.save();
      const cx0 = width / 2;
      const cy0 = height / 2;
      const rUnit = Math.min(width, height) * 0.42;
      const ringRadii = [rUnit * 0.48, rUnit * 0.88, rUnit * 1.28];
      ctx.strokeStyle = `rgba(${repulsorRgb}, 0.06)`;
      ctx.lineWidth = 1;
      for (const r of ringRadii) {
        ctx.beginPath();
        ctx.arc(cx0, cy0, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Degree tick marks on middle calibration ring
      const midR = ringRadii[1];
      ctx.strokeStyle = `rgba(${whiteRgb}, 0.08)`;
      for (let deg = 0; deg < 360; deg += 30) {
        const rad = (deg * Math.PI) / 180;
        const r1 = midR - 4;
        const r2 = midR + 4;
        ctx.beginPath();
        ctx.moveTo(cx0 + Math.cos(rad) * r1, cy0 + Math.sin(rad) * r1);
        ctx.lineTo(cx0 + Math.cos(rad) * r2, cy0 + Math.sin(rad) * r2);
        ctx.stroke();
      }

      // Subtle Repulsor Field Halo around Pointer
      if (sim.pointer.active && !sim.draggedNodeId && !prefersReduced) {
        const pg = ctx.createRadialGradient(
          sim.pointer.x,
          sim.pointer.y,
          0,
          sim.pointer.x,
          sim.pointer.y,
          90
        );
        pg.addColorStop(0, `rgba(${repulsorRgb}, 0.11)`);
        pg.addColorStop(0.6, `rgba(${accentRgb}, 0.04)`);
        pg.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(sim.pointer.x, sim.pointer.y, 90, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Update smooth blend weights
      for (const node of sim.nodes) {
        const targetFocus = node.id === currentFocus ? 1 : 0;
        const targetNeighbor = sim.edges.some(
          (e) =>
            (e.source === currentFocus && e.target === node.id) ||
            (e.target === currentFocus && e.source === node.id)
        )
          ? 1
          : 0;
        node.focusBlend += (targetFocus - node.focusBlend) * 0.16;
        node.neighborBlend += (targetNeighbor - node.neighborBlend) * 0.16;
      }

      // Compute dynamic Bezier curves
      const edgeCurves = sim.edges.map((edge, idx) => {
        const a = sim.nodes.find((n) => n.id === edge.source);
        const b = sim.nodes.find((n) => n.id === edge.target);
        if (!a || !b) return null;

        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;

        const baseBow = (idx % 2 === 0 ? 1 : -1) * Math.min(20, len * 0.085);
        const velFlex = ((a.vx + b.vx) * nx + (a.vy + b.vy) * ny) * 1.1;
        const ctrlX = mx + nx * (baseBow + velFlex);
        const ctrlY = my + ny * (baseBow + velFlex);
        const activeWeight = Math.max(a.focusBlend, b.focusBlend);

        return { edge, a, b, ctrlX, ctrlY, activeWeight };
      });

      // 1. Render Repulsor Energy Conduits (Additive Outer Sheath + Core Line)
      for (const curve of edgeCurves) {
        if (!curve) continue;
        const { a, b, ctrlX, ctrlY, activeWeight } = curve;

        if (activeWeight > 0.05) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          // Outer soft repulsor aura
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.quadraticCurveTo(ctrlX, ctrlY, b.x, b.y);
          ctx.strokeStyle = `rgba(${repulsorRgb}, ${0.22 * activeWeight})`;
          ctx.lineWidth = 6 * activeWeight;
          ctx.stroke();

          // Focused beam gradient
          const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
          grad.addColorStop(0, `rgba(${repulsorRgb}, ${0.55 + 0.4 * activeWeight})`);
          grad.addColorStop(0.5, `rgba(255, 255, 255, ${0.4 + 0.5 * activeWeight})`);
          grad.addColorStop(1, `rgba(${accentRgb}, ${0.45 + 0.45 * activeWeight})`);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.quadraticCurveTo(ctrlX, ctrlY, b.x, b.y);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.4 + activeWeight * 0.9;
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.quadraticCurveTo(ctrlX, ctrlY, b.x, b.y);
          ctx.strokeStyle = `rgba(${whiteRgb}, 0.1)`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // 2. Render Repulsor Energy Bolts along Curved Conduits
      if (!prefersReduced) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < pulses.length; i++) {
          const p = pulses[i];
          const curve = edgeCurves[i];
          if (!curve) continue;

          p.t = (p.t + p.speed) % 1;
          const tDir = p.reverse ? 1 - p.t : p.t;
          const { a, b, ctrlX, ctrlY, activeWeight } = curve;

          for (let step = 4; step >= 0; step--) {
            const trailT = Math.max(0, Math.min(1, tDir + (p.reverse ? step * 0.022 : -step * 0.022)));
            const pt = evalQuad(a.x, a.y, ctrlX, ctrlY, b.x, b.y, trailT);
            const fade = (1 - step / 5) * (activeWeight > 0.2 ? 0.98 : 0.42);
            const r = (activeWeight > 0.2 ? 2.8 : 1.7) * (1 - step * 0.16);

            ctx.beginPath();
            ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
            ctx.fillStyle =
              step === 0 && activeWeight > 0.2
                ? '#FFFFFF'
                : activeWeight > 0.2
                ? `rgba(${repulsorRgb}, ${fade})`
                : `rgba(${accentRgb}, ${fade})`;
            ctx.fill();
          }
        }
        ctx.restore();
      }

      // 3. Render Expanding Repulsor Shockwave Ripples
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 3.8;
        rp.alpha *= 0.92;
        if (rp.r >= rp.maxR || rp.alpha < 0.03) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${repulsorRgb}, ${rp.alpha})`;
        ctx.lineWidth = 1.8;
        ctx.stroke();
      }
      ctx.restore();

      // 4. Render Arc-Reactor / Repulsor Cell Nodes
      for (const node of sim.nodes) {
        const fb = node.focusBlend;
        const nb = node.neighborBlend;
        const r = node.radius + fb * 5 + nb * 1.5;

        // Soft Repulsor Cyan + Accent Outer Glow
        if (fb > 0.04 || nb > 0.08) {
          const haloR = r + 22 + fb * 12;
          const halo = ctx.createRadialGradient(node.x, node.y, r * 0.4, node.x, node.y, haloR);
          halo.addColorStop(0, `rgba(${repulsorRgb}, ${0.38 * fb + 0.12 * nb})`);
          halo.addColorStop(0.55, `rgba(${accentRgb}, ${0.18 * fb + 0.06 * nb})`);
          halo.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(node.x, node.y, haloR, 0, Math.PI * 2);
          ctx.fill();
        }

        // Counter-Rotating Stark HUD Calibration Brackets around Focused Node
        if (fb > 0.12) {
          const spin = now * 0.0016;
          ctx.save();
          // Outer cyan arc segments
          ctx.strokeStyle = `rgba(${repulsorRgb}, ${0.85 * fb})`;
          ctx.lineWidth = 1.5;
          for (let k = 0; k < 3; k++) {
            const start = spin + (k * Math.PI * 2) / 3;
            ctx.beginPath();
            ctx.arc(node.x, node.y, r + 9, start, start + Math.PI * 0.42);
            ctx.stroke();
          }
          // Counter-rotating inner accent ring
          ctx.strokeStyle = `rgba(${accentRgb}, ${0.65 * fb})`;
          ctx.lineWidth = 1.2;
          ctx.setLineDash([3, 5]);
          ctx.beginPath();
          ctx.arc(node.x, node.y, r + 5, -spin * 1.4, -spin * 1.4 + Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        }

        // Outer Metallic Armor Housing Ring
        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        const housingGrad = ctx.createLinearGradient(node.x, node.y - r, node.x, node.y + r);
        housingGrad.addColorStop(0, pTheme.hex.elevated);
        housingGrad.addColorStop(1, pTheme.hex.ink);
        ctx.fillStyle = housingGrad;
        ctx.fill();
        ctx.lineWidth = 1.8 + fb * 0.8;
        ctx.strokeStyle =
          fb > 0.35
            ? pTheme.hex.accent
            : nb > 0.3
            ? `rgba(${accentRgb}, ${0.45 + nb * 0.35})`
            : `rgba(${whiteRgb}, 0.22)`;
        ctx.stroke();

        // Inner Arc-Reactor Plasma Core Ring
        const innerR = r * 0.72;
        const coreGrad = ctx.createRadialGradient(node.x, node.y, 1, node.x, node.y, innerR);
        if (fb > 0.4) {
          coreGrad.addColorStop(0, '#FFFFFF');
          coreGrad.addColorStop(0.55, `rgba(${repulsorRgb}, 0.92)`);
          coreGrad.addColorStop(1, `rgba(${repulsorRgb}, 0.25)`);
        } else if (nb > 0.35) {
          coreGrad.addColorStop(0, `rgba(${repulsorRgb}, 0.42)`);
          coreGrad.addColorStop(1, 'rgba(56, 189, 248, 0.05)');
        } else {
          coreGrad.addColorStop(0, `rgba(${repulsorRgb}, 0.14)`);
          coreGrad.addColorStop(1, 'rgba(56, 189, 248, 0.02)');
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, innerR, 0, Math.PI * 2);
        ctx.fillStyle = coreGrad;
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle =
          fb > 0.3
            ? `rgba(224, 242, 254, ${0.85 * fb})`
            : `rgba(${repulsorRgb}, ${0.22 + nb * 0.35})`;
        ctx.stroke();

        // Crisp Code inside Reactor Core
        ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle =
          fb > 0.45
            ? '#081018'
            : nb > 0.4
            ? repulsorCoreHex
            : pTheme.hex.white;
        ctx.fillText(node.code, node.x, node.y);
      }

      // 5. Render Floating Pill Labels above everything (zero beam overlap & edge-clamped)
      for (const node of sim.nodes) {
        const fb = node.focusBlend;
        const nb = node.neighborBlend;
        const r = node.radius + fb * 5 + nb * 1.5;

        ctx.font = `${fb > 0.4 ? '600' : '500'} ${width < 480 ? 9.5 : 10.5}px "Plus Jakarta Sans", sans-serif`;
        const textW = ctx.measureText(node.label).width;
        const pillW = textW + 14;
        const pillH = 20;
        const px = Math.max(6, Math.min(width - pillW - 6, node.x - pillW / 2));
        const py = Math.max(6, Math.min(height - pillH - 6, node.y + r + 8));

        ctx.beginPath();
        ctx.roundRect(px, py, pillW, pillH, 6);
        ctx.fillStyle =
          fb > 0.4
            ? pTheme.hex.accent
            : `rgba(${pTheme.rgb.ink.replaceAll(' ', ',')}, 0.92)`;
        ctx.fill();

        ctx.lineWidth = 1;
        ctx.strokeStyle =
          fb > 0.4
            ? pTheme.hex.accent
            : nb > 0.4
            ? `rgba(${repulsorRgb}, 0.55)`
            : `rgba(${whiteRgb}, 0.14)`;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle =
          fb > 0.4
            ? pTheme.hex.ink
            : nb > 0.4
            ? repulsorCoreHex
            : pTheme.hex.warm;
        ctx.fillText(node.label, px + pillW / 2, py + pillH / 2 + 0.5);
      }

      frameCount++;
      if (frameCount % 8 === 0) {
        setKineticEnergy(sim.kineticEnergy.toFixed(2));
      }
    };

    frameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameId);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, [nexusDomains]); // eslint-disable-line react-hooks/exhaustive-deps

  const triggerShockwave = () => {
    const sim = simRef.current;
    if (!sim) return;
    const activeNode = sim.nodes.find((n) => n.id === selectedId);
    if (activeNode) {
      spawnRippleRef.current?.(activeNode.x, activeNode.y, 240);
    }
    for (const node of sim.nodes) {
      const angle = Math.random() * Math.PI * 2;
      sim.applyImpulse(node.id, Math.cos(angle) * 15, Math.sin(angle) * 15);
    }
  };

  const resetLayout = () => {
    const sim = simRef.current;
    if (!sim) return;
    const { width, height } = sim.bounds;
    sim.nodes.forEach((n, i) => {
      const angle = (i / sim.nodes.length) * Math.PI * 2 - Math.PI / 2;
      const rx = width * 0.34;
      const ry = height * 0.31;
      n.x = width / 2 + Math.cos(angle) * rx;
      n.y = height / 2 + Math.sin(angle) * ry;
      n.vx = 0;
      n.vy = 0;
    });
  };

  return (
    <section id="universe" className="relative py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-10 bg-nexus-carbon text-nexus-white border-t border-nexus-border overflow-hidden">
      <div className="absolute inset-0 bg-schematic-grid pointer-events-none opacity-20" />

      <div className="max-w-[1440px] mx-auto relative z-10 space-y-12">
        
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-nexus-border font-mono text-xs uppercase tracking-technical-wide text-nexus-muted">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-sky-400" />
            <span className="font-bold text-nexus-white">02 — Repulsor Core Skill Topology</span>
          </div>
          <div>
            <span>Force-Directed Arc-Reactor Matrix</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <span className="font-mono text-xs uppercase tracking-technical-wide text-nexus-lime font-semibold">
              Stark-Inspired Capability Matrix
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-display-tight text-nexus-white leading-tight">
              Interactive repulsor node network.
            </h2>
            <p className="text-sm sm:text-base text-nexus-warm leading-relaxed font-sans max-w-2xl">
              Each engineering domain operates as an arc-reactor core coupled by flexible repulsor energy conduits. Drag any core, click to emit a shockwave ripple, or fire a full network impulse.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
            <div className="px-3 py-2 rounded-lg bg-nexus-surface border border-nexus-border text-nexus-muted">
              E<sub>k</sub>: <span className="text-sky-400 font-semibold">{kineticEnergy}</span> J
            </div>
            <button
              type="button"
              onClick={triggerShockwave}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-nexus-surface hover:bg-nexus-elevated border border-nexus-border hover:border-sky-400 text-nexus-white transition-colors"
            >
              <Zap className="w-3.5 h-3.5 text-sky-400" />
              <span>Repulsor Pulse</span>
            </button>
            <button
              type="button"
              onClick={resetLayout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-nexus-surface hover:bg-nexus-elevated border border-nexus-border text-nexus-muted hover:text-nexus-white transition-colors"
              aria-label="Reset node positions"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="flex overflow-x-auto no-scrollbar pb-1 sm:pb-0 sm:flex-wrap sm:overflow-visible gap-2 font-mono text-[11px]">
          {nexusDomains.map((d) => {
            const isSel = selectedId === d.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => {
                  setSelectedId(d.id);
                  const n = simRef.current?.nodes.find((x) => x.id === d.id);
                  if (n) spawnRippleRef.current?.(n.x, n.y, 125);
                }}
                className={`shrink-0 px-3 py-1.5 rounded-lg border transition-colors ${
                  isSel
                    ? 'bg-nexus-lime text-nexus-ink border-nexus-lime font-bold'
                    : 'bg-nexus-surface text-nexus-muted border-nexus-border hover:text-nexus-white'
                }`}
              >
                {d.code} · {d.name.split('&')[0].trim()}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          <div
            ref={containerRef}
            className="lg:col-span-8 relative h-[350px] sm:h-[460px] lg:h-[520px] bg-nexus-surface border border-nexus-border rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Stark HUD Corner Brackets */}
            <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-sky-400/50 pointer-events-none" />
            <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-sky-400/50 pointer-events-none" />
            <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-sky-400/50 pointer-events-none" />
            <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-sky-400/50 pointer-events-none" />

            <div className="absolute top-3.5 left-5 sm:left-6 font-mono text-[9px] sm:text-[10px] text-nexus-muted pointer-events-none select-none z-10">
              ARC-REACTOR CORES · REPULSORS
            </div>
            <div className="hidden sm:block absolute top-3.5 right-6 font-mono text-[10px] text-sky-400 pointer-events-none select-none z-10">
              DRAG &amp; PULSE ACTIVE
            </div>

            <canvas
              ref={canvasRef}
              data-cursor="drag"
              className="w-full h-full block touch-none"
            />
          </div>

          <div className="lg:col-span-4 bg-nexus-surface border border-nexus-border rounded-2xl p-6 sm:p-7 shadow-2xl font-mono overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDomain.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between pb-4 border-b border-nexus-border text-xs">
                  <span className="text-sky-400 font-semibold">{activeDomain.code}</span>
                  <span className="text-nexus-lime font-bold">{activeDomain.sla}</span>
                </div>

                <div>
                  <span className="text-[10px] text-nexus-cobalt uppercase tracking-technical-wide block mb-1 font-semibold">
                    {activeDomain.category}
                  </span>
                  <h3 className="text-xl font-bold font-sans text-nexus-white">
                    {activeDomain.name}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm font-sans text-nexus-warm leading-relaxed">
                    {activeDomain.description}
                  </p>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] uppercase text-nexus-muted tracking-wider block">
                    Core Technologies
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

                <div className="p-4 bg-nexus-elevated border border-nexus-border space-y-2 rounded-xl">
                  <span className="text-[10px] text-nexus-muted uppercase tracking-wider block">
                    Applied In Case Study
                  </span>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold font-sans text-nexus-white">
                      {activeDomain.linkedProjectName}
                    </span>
                    <a
                      href="#works"
                      className="inline-flex items-center gap-1 text-xs text-nexus-lime hover:underline"
                    >
                      <span>Inspect</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="pt-2 border-t border-nexus-border space-y-2">
                  <span className="text-[10px] text-nexus-muted uppercase tracking-wider block">
                    Coupled Subsystems
                  </span>
                  <div className="flex flex-wrap gap-2 text-sky-400 text-[11px]">
                    {connectedIds.map((connId) => {
                      const target = nexusDomains.find((d) => d.id === connId);
                      if (!target) return null;
                      return (
                        <button
                          key={connId}
                          type="button"
                          onClick={() => {
                            setSelectedId(connId);
                            const n = simRef.current?.nodes.find((x) => x.id === connId);
                            if (n) spawnRippleRef.current?.(n.x, n.y, 125);
                          }}
                          className="hover:underline flex items-center gap-1 bg-nexus-ink px-2.5 py-1 rounded border border-nexus-border"
                        >
                          <span>→</span>
                          <span>{target.name.split(/[,&]/)[0].trim()}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
