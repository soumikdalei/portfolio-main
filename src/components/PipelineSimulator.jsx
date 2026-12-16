import React, { useEffect, useRef, useState } from 'react';
import { Zap } from 'lucide-react';
import { useTheme } from '../theme/ThemeContext';

/**
 * Interactive Full-Stack Pipeline & Queuing Physics Simulator
 * Dynamically color-graded with active UI/UX palette.
 */
export default function PipelineSimulator() {
  const { palette } = useTheme();
  const paletteRef = useRef(palette);
  useEffect(() => {
    paletteRef.current = palette;
  }, [palette]);

  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  const [rps, setRps] = useState(650);
  const [cacheHitRate, setCacheHitRate] = useState(72);
  const [workers, setWorkers] = useState(12);
  const [burstActive, setBurstActive] = useState(false);

  const paramsRef = useRef({ rps, cacheHitRate, workers, burstActive });
  useEffect(() => {
    paramsRef.current = { rps, cacheHitRate, workers, burstActive };
  }, [rps, cacheHitRate, workers, burstActive]);

  const effectiveRps = burstActive ? rps * 1.85 : rps;
  const dbRps = effectiveRps * (1 - cacheHitRate / 100);
  const workerCapacity = workers * 48;
  const utilization = Math.min(0.99, dbRps / Math.max(1, workerCapacity));
  const queueDepth = utilization > 0.72 ? Math.round(((utilization - 0.65) * 140) * (dbRps / 250)) : Math.round(utilization * 4);
  const p99Latency = Math.round(
    (cacheHitRate / 100) * 6 +
      (1 - cacheHitRate / 100) * (18 + (utilization / Math.max(0.04, 1 - utilization)) * 22)
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 800;
    let height = 280;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const packets = [];
    let spawnAccumulator = 0;
    let frameId;
    let lastTime = performance.now();

    const getStages = (w, h) => {
      if (w < 540) {
        return {
          client: { x: w * 0.18, y: h * 0.28, label: 'React.js', sub: 'Client' },
          gateway: { x: w * 0.5, y: h * 0.28, label: 'REST API', sub: 'FastAPI' },
          cache: { x: w * 0.82, y: h * 0.28, label: 'Cache', sub: 'Fast Hit' },
          worker: { x: w * 0.3, y: h * 0.74, label: 'Workers', sub: `${paramsRef.current.workers} Thr` },
          db: { x: w * 0.76, y: h * 0.74, label: 'Mongo/SQL', sub: 'Indexed' },
        };
      }
      const midY = h * 0.56;
      const topY = h * 0.24;
      return {
        client: { x: w * 0.1, y: midY, label: 'React.js UI', sub: 'Tailwind' },
        gateway: { x: w * 0.3, y: midY, label: 'REST API', sub: 'FastAPI / Express' },
        cache: { x: w * 0.53, y: topY, label: 'Indexed Cache', sub: 'Fast Hit' },
        worker: { x: w * 0.58, y: midY, label: 'AI / App Workers', sub: `${paramsRef.current.workers} Threads` },
        db: { x: w * 0.87, y: midY, label: 'MongoDB / SQL', sub: 'Indexed Store' },
      };
    };

    const drawNode = (node, color, pTheme, isHot = false) => {
      const boxW = width < 540 ? Math.max(66, Math.min(96, width * 0.26)) : 114;
      const boxH = width < 540 ? 40 : 44;
      const x = node.x - boxW / 2;
      const y = node.y - boxH / 2;

      ctx.fillStyle = pTheme.hex.surface;
      ctx.strokeStyle = isHot ? '#FF6B6B' : color;
      ctx.lineWidth = isHot ? 1.8 : 1.25;

      ctx.beginPath();
      ctx.roundRect(x, y, boxW, boxH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = pTheme.hex.white;
      ctx.font = `600 ${width < 560 ? 9 : 11}px "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(node.label, node.x, node.y - 6);

      ctx.fillStyle = isHot ? '#FF6B6B' : pTheme.hex.muted;
      ctx.font = `500 ${width < 560 ? 8 : 9}px "JetBrains Mono", monospace`;
      ctx.fillText(node.sub, node.x, node.y + 9);
    };

    const tick = (now) => {
      frameId = requestAnimationFrame(tick);
      if (document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const pTheme = paletteRef.current;
      const accentRgb = pTheme.rgb.accent.replaceAll(' ', ',');
      const secRgb = pTheme.rgb.secondary.replaceAll(' ', ',');
      const whiteRgb = pTheme.rgb.white.replaceAll(' ', ',');

      const { rps: curRps, cacheHitRate: curHit, workers: curWorkers, burstActive: curBurst } = paramsRef.current;
      const effRps = curBurst ? curRps * 1.85 : curRps;
      const stages = getStages(width, height);

      if (!prefersReduced) {
        const spawnRate = Math.min(48, Math.max(4, effRps / 35));
        spawnAccumulator += spawnRate * dt;
        while (spawnAccumulator >= 1) {
          spawnAccumulator -= 1;
          const isCacheHit = Math.random() * 100 < curHit;
          packets.push({
            t: 0,
            segment: 0,
            isCacheHit,
            yOffset: (Math.random() - 0.5) * 10,
            speed: 1.3 + Math.random() * 0.35,
          });
        }
      }

      ctx.clearRect(0, 0, width, height);

      const drawRail = (a, b, dashed = false, color = `rgba(${whiteRgb}, 0.14)`) => {
        ctx.save();
        ctx.beginPath();
        if (dashed) ctx.setLineDash([4, 4]);
        ctx.moveTo(a.x, a.y);
        const cx = (a.x + b.x) / 2;
        ctx.bezierCurveTo(cx, a.y, cx, b.y, b.x, b.y);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
      };

      drawRail(stages.client, stages.gateway);
      drawRail(stages.gateway, stages.cache, true, `rgba(${accentRgb}, 0.3)`);
      drawRail(stages.gateway, stages.worker);
      drawRail(stages.worker, stages.db, false, `rgba(${secRgb}, 0.32)`);

      const dbRate = effRps * (1 - curHit / 100);
      const cap = curWorkers * 48;
      const loadRatio = dbRate / Math.max(1, cap);
      const isBackpressured = loadRatio > 0.85;

      for (let i = packets.length - 1; i >= 0; i--) {
        const p = packets[i];
        const slowdown = p.segment >= 1 && !p.isCacheHit && isBackpressured ? 0.42 : 1;
        p.t += p.speed * slowdown * dt;

        if (p.t >= 1) {
          p.t = 0;
          p.segment++;
          if ((p.isCacheHit && p.segment > 1) || (!p.isCacheHit && p.segment > 2)) {
            packets.splice(i, 1);
            continue;
          }
        }

        let from, to;
        if (p.segment === 0) {
          from = stages.client;
          to = stages.gateway;
        } else if (p.segment === 1) {
          from = stages.gateway;
          to = p.isCacheHit ? stages.cache : stages.worker;
        } else {
          from = stages.worker;
          to = stages.db;
        }

        const cx = (from.x + to.x) / 2;
        const u = 1 - p.t;
        const px =
          u * u * u * from.x +
          3 * u * u * p.t * cx +
          3 * u * p.t * p.t * cx +
          p.t * p.t * p.t * to.x;
        const py =
          u * u * u * from.y +
          3 * u * u * p.t * from.y +
          3 * u * p.t * p.t * to.y +
          p.t * p.t * p.t * to.y +
          p.yOffset * Math.sin(p.t * Math.PI);

        ctx.beginPath();
        ctx.arc(px, py, p.isCacheHit ? 3 : 3.2, 0, Math.PI * 2);
        ctx.fillStyle =
          p.segment === 0
            ? pTheme.hex.white
            : p.isCacheHit
            ? pTheme.hex.accent
            : isBackpressured
            ? '#FF6B6B'
            : pTheme.hex.secondary;
        ctx.fill();
      }

      if (packets.length > 220) {
        packets.splice(0, packets.length - 220);
      }

      drawNode(stages.client, `rgba(${whiteRgb}, 0.3)`, pTheme);
      drawNode(stages.gateway, `rgba(${whiteRgb}, 0.35)`, pTheme);
      drawNode(stages.cache, `rgba(${accentRgb}, 0.75)`, pTheme);
      drawNode(stages.worker, `rgba(${secRgb}, 0.75)`, pTheme, isBackpressured);
      drawNode(stages.db, `rgba(${secRgb}, 0.85)`, pTheme);
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section id="simulator" className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-nexus-carbon text-nexus-white border-t border-nexus-border overflow-hidden">
      <div className="max-w-[1440px] mx-auto relative z-10 space-y-12">
        
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-nexus-border font-mono text-xs uppercase tracking-technical-wide text-nexus-muted">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-nexus-cobalt" />
            <span className="font-bold text-nexus-white">03 — Distributed Systems &amp; Queuing Playground</span>
          </div>
          <div>
            <span>Interactive Client-to-Database Flow Model</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <span className="font-mono text-xs uppercase tracking-technical-wide text-nexus-lime font-semibold">
              Frontend × Backend Engineering Sandbox
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-display-tight text-nexus-white leading-tight">
              Tune concurrency, caching, and backpressure live.
            </h2>
            <p className="text-sm sm:text-base text-nexus-warm leading-relaxed font-sans max-w-2xl">
              An interactive model illustrating how frontend requests traverse edge gateways, Redis hit paths (<span className="text-nexus-lime font-mono">primary accent</span>), and async worker pools (<span className="text-nexus-cobalt font-mono">secondary accent</span>) under variable load.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-3 font-mono">
            <div className="p-4 rounded-xl bg-nexus-surface border border-nexus-border">
              <div className="text-[10px] text-nexus-muted uppercase">Est. P99</div>
              <div className={`text-xl font-bold mt-1 ${p99Latency > 120 ? 'text-rose-400' : 'text-nexus-lime'}`}>
                {p99Latency} ms
              </div>
            </div>
            <div className="p-4 rounded-xl bg-nexus-surface border border-nexus-border">
              <div className="text-[10px] text-nexus-muted uppercase">DB Load</div>
              <div className="text-xl font-bold mt-1 text-nexus-cobalt">
                {Math.round(dbRps)}/s
              </div>
            </div>
            <div className="p-4 rounded-xl bg-nexus-surface border border-nexus-border">
              <div className="text-[10px] text-nexus-muted uppercase">Queue Depth</div>
              <div className={`text-xl font-bold mt-1 ${queueDepth > 20 ? 'text-rose-400' : 'text-nexus-white'}`}>
                {queueDepth}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-nexus-surface border border-nexus-border overflow-hidden shadow-2xl">
          
          <div ref={containerRef} className="relative h-[240px] sm:h-[300px] w-full bg-nexus-footer border-b border-nexus-border">
            <div className="absolute top-2.5 left-3 sm:left-4 right-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-nexus-muted pointer-events-none">
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-nexus-lime" /> Cache Hit
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-nexus-cobalt" /> Worker → DB
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-400" /> Backpressure
                </span>
              </div>
              <span className="hidden sm:inline">SIMULATION MODEL (CLIENT-SIDE)</span>
            </div>

            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>

          <div className="p-5 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-center font-mono text-xs">
            
            <div className="space-y-2">
              <div className="flex justify-between text-nexus-warm">
                <span>Incoming Traffic</span>
                <span className="text-nexus-white font-bold">{Math.round(effectiveRps)} RPS</span>
              </div>
              <input
                type="range"
                min="100"
                max="2000"
                step="50"
                value={rps}
                onChange={(e) => setRps(Number(e.target.value))}
                style={{ accentColor: palette.hex.accent }}
                className="w-full cursor-pointer"
                aria-label="Incoming Traffic Requests per second"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-nexus-warm">
                <span>Redis Cache Hit Rate</span>
                <span className="text-nexus-lime font-bold">{cacheHitRate}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="95"
                step="5"
                value={cacheHitRate}
                onChange={(e) => setCacheHitRate(Number(e.target.value))}
                style={{ accentColor: palette.hex.accent }}
                className="w-full cursor-pointer"
                aria-label="Redis Cache Hit Rate percentage"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-nexus-warm">
                <span>Worker Concurrency</span>
                <span className="text-nexus-cobalt font-bold">{workers} Workers</span>
              </div>
              <input
                type="range"
                min="2"
                max="32"
                step="2"
                value={workers}
                onChange={(e) => setWorkers(Number(e.target.value))}
                style={{ accentColor: palette.hex.secondary }}
                className="w-full cursor-pointer"
                aria-label="Worker Concurrency count"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setBurstActive((b) => !b)}
                className={`w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold uppercase tracking-wider transition-all border ${
                  burstActive
                    ? 'bg-rose-500/20 border-rose-400 text-rose-300'
                    : 'bg-nexus-elevated hover:bg-nexus-lime border-nexus-border hover:border-nexus-lime text-nexus-white hover:text-nexus-ink'
                }`}
              >
                <Zap className="w-4 h-4" />
                <span>{burstActive ? 'Stop Traffic Spike' : 'Simulate 1.85× Spike'}</span>
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
