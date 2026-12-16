import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useTheme } from '../theme/ThemeContext';

/**
 * Interactive Mark-50 Repulsor Physics Canvas
 * - Damped 3D spring-mass card tilt + Newton's 3rd Law firing recoil
 * - Proximity sensor centered strictly on the open repulsor palm
 * - Fires a straight, multi-layered optical repulsor beam outward from the palm
 * - Ballistic sparks with gravity, drag, and boundary restitution
 */
export default function HeroIronManHUD({ onTelemetry, burstSignal }) {
  const { palette } = useTheme();
  const paletteRef = useRef(palette);
  useEffect(() => {
    paletteRef.current = palette;
  }, [palette]);

  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const manualBurstRef = useRef(null);

  // Damped 3D spring tilt & recoil physics
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawKickX = useMotionValue(0);
  const rawKickY = useMotionValue(0);

  const springCfg = { stiffness: 190, damping: 20, mass: 0.7 };
  const rotateX = useSpring(rawRotateX, springCfg);
  const rotateY = useSpring(rawRotateY, springCfg);
  const kickX = useSpring(rawKickX, { stiffness: 260, damping: 16, mass: 0.5 });
  const kickY = useSpring(rawKickY, { stiffness: 260, damping: 16, mass: 0.5 });

  const [sheenPos, setSheenPos] = useState({ x: 50, y: 50, active: false });

  useEffect(() => {
    if (burstSignal > 0) {
      manualBurstRef.current?.();
    }
  }, [burstSignal]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 380;
    let height = 380;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width || 380;
      height = rect.height || 380;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Exact normalized coordinates on 1:1 Mark-50 artwork
    const ANCHORS = {
      palm: { x: 0.805, y: 0.862 },
      chest: { x: 0.582, y: 0.562 },
      eyeL: { x: 0.468, y: 0.212 },
      eyeR: { x: 0.542, y: 0.210 },
    };

    const state = {
      pointerX: 0,
      pointerY: 0,
      pointerInside: false,
      charge: 0,
      firing: false,
      manualTimer: 0,
      wavePhase: 0,
    };

    const sparks = [];
    const intakeParticles = [];
    const shockwaves = [];

    manualBurstRef.current = () => {
      state.manualTimer = 0.9;
      state.charge = 1.0;

      if (!prefersReduced) {
        // Recoil opposite to straight-left outward beam (+X, -Y)
        rawKickX.set(8);
        rawKickY.set(-1.2);
        setTimeout(() => {
          rawKickX.set(0);
          rawKickY.set(0);
        }, 120);
      }
    };

    const getPos = (e) => {
      const rect = container.getBoundingClientRect();
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const onPointerMove = (e) => {
      const pos = getPos(e);
      state.pointerX = pos.x;
      state.pointerY = pos.y;
      state.pointerInside = true;

      const nx = pos.x / width - 0.5;
      const ny = pos.y / height - 0.5;
      setSheenPos({ x: (pos.x / width) * 100, y: (pos.y / height) * 100, active: true });

      if (!prefersReduced) {
        rawRotateY.set(nx * 14);
        rawRotateX.set(-ny * 14);
      }
    };

    const onPointerDown = (e) => {
      const pos = getPos(e);
      state.pointerX = pos.x;
      state.pointerY = pos.y;
      state.pointerInside = true;
      state.manualTimer = 0.75;
      state.charge = Math.max(state.charge, 0.85);
    };

    const onPointerLeave = () => {
      state.pointerInside = false;
      rawRotateX.set(0);
      rawRotateY.set(0);
      rawKickX.set(0);
      rawKickY.set(0);
      setSheenPos((s) => ({ ...s, active: false }));
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointerleave', onPointerLeave);

    let frameId;
    let lastTime = performance.now();
    let hudTick = 0;

    const tick = (now) => {
      frameId = requestAnimationFrame(tick);
      if (document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const palmX = ANCHORS.palm.x * width;
      const palmY = ANCHORS.palm.y * height;

      // Proximity sensor strictly around the open repulsor palm
      let isNearHand = false;
      let proximityFactor = 0;

      if (state.manualTimer > 0) {
        state.manualTimer = Math.max(0, state.manualTimer - dt);
        isNearHand = true;
        proximityFactor = 1.0;
      } else if (state.pointerInside) {
        const dPalm = Math.hypot(state.pointerX - palmX, state.pointerY - palmY);
        const triggerRadius = Math.max(92, width * 0.25);

        if (dPalm <= triggerRadius) {
          isNearHand = true;
          proximityFactor = Math.max(0.3, 1 - dPalm / triggerRadius);
        }
      }

      // Capacitor charge & discharge dynamics
      const targetCharge = isNearHand ? 0.6 + proximityFactor * 0.4 : 0;
      const rate = isNearHand ? 10.5 : 4.5;
      state.charge += (targetCharge - state.charge) * Math.min(1, rate * dt);

      const wasFiring = state.firing;
      state.firing = isNearHand && state.charge > 0.22;

      // Straight outward beam vector: fires straight across lower foreground clear of arms
      const endX = 0;
      const endY = palmY + height * 0.025;
      const dx = endX - palmX;
      const dy = endY - palmY;
      const beamLen = Math.hypot(dx, dy) || 1;
      const ux = dx / beamLen;
      const uy = dy / beamLen;
      const nx = -uy;
      const ny = ux;

      // Newton's 3rd Law Recoil Impulse opposite straight beam vector
      if (state.firing && !prefersReduced) {
        if (!wasFiring) {
          rawKickX.set(-ux * 7.5);
          rawKickY.set(-uy * 7.5);
          setTimeout(() => {
            rawKickX.set(-ux * 2.2);
            rawKickY.set(-uy * 2.2);
          }, 90);
        } else {
          rawKickX.set(-ux * 2.2 + (Math.random() - 0.5) * 1.1);
          rawKickY.set(-uy * 2.2 + (Math.random() - 0.5) * 1.1);
        }
      } else if (wasFiring) {
        rawKickX.set(0);
        rawKickY.set(0);
      }

      state.wavePhase += dt * 28;
      ctx.clearRect(0, 0, width, height);

      const pTheme = paletteRef.current;
      const accentHex = pTheme.hex.accent;
      const chestX = ANCHORS.chest.x * width;
      const chestY = ANCHORS.chest.y * height;

      // 1. Additive Optical Rendering Layer
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      const basePulse = 0.22 + Math.sin(now * 0.004) * 0.06;
      const reactorAlpha = Math.min(0.92, basePulse + state.charge * 0.65);

      const drawGlow = (gx, gy, r, colorInner, colorOuter) => {
        const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, r);
        g.addColorStop(0, colorInner);
        g.addColorStop(0.45, colorOuter);
        g.addColorStop(1, 'rgba(0, 229, 255, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(gx, gy, r, 0, Math.PI * 2);
        ctx.fill();
      };

      // Chest Arc Reactor & Eyes Harmonic Glow
      drawGlow(
        chestX,
        chestY,
        24 + state.charge * 24,
        `rgba(220, 252, 255, ${reactorAlpha * 0.55})`,
        `rgba(0, 217, 255, ${reactorAlpha * 0.28})`
      );
      drawGlow(
        ANCHORS.eyeL.x * width,
        ANCHORS.eyeL.y * height,
        12 + state.charge * 10,
        `rgba(230, 253, 255, ${0.3 + state.charge * 0.55})`,
        `rgba(0, 229, 255, ${0.18 + state.charge * 0.3})`
      );
      drawGlow(
        ANCHORS.eyeR.x * width,
        ANCHORS.eyeR.y * height,
        12 + state.charge * 10,
        `rgba(230, 253, 255, ${0.3 + state.charge * 0.55})`,
        `rgba(0, 229, 255, ${0.18 + state.charge * 0.3})`
      );

      // Palm Muzzle Bloom
      const palmRadius = 18 + state.charge * 34 + Math.sin(now * 0.015) * (state.firing ? 4 : 1.5);
      drawGlow(
        palmX,
        palmY,
        palmRadius,
        `rgba(255, 255, 255, ${0.35 + state.charge * 0.65})`,
        `rgba(56, 189, 248, ${0.22 + state.charge * 0.55})`
      );

      // 2. Electromagnetic Intake Particles pulled into palm
      if (!prefersReduced && (state.charge > 0.1 || state.firing)) {
        if (intakeParticles.length < 22 && Math.random() < 0.55) {
          const ang = Math.random() * Math.PI * 2;
          const dist = 32 + Math.random() * 42;
          intakeParticles.push({
            x: palmX + Math.cos(ang) * dist,
            y: palmY + Math.sin(ang) * dist,
            vx: 0,
            vy: 0,
            life: 1,
          });
        }
      }

      for (let i = intakeParticles.length - 1; i >= 0; i--) {
        const ip = intakeParticles[i];
        const idx = palmX - ip.x;
        const idy = palmY - ip.y;
        const d = Math.hypot(idx, idy) || 1;
        const accel = Math.min(2600, 95000 / Math.max(80, d * d));
        ip.vx = (ip.vx + (idx / d) * accel * dt) * 0.92;
        ip.vy = (ip.vy + (idy / d) * accel * dt) * 0.92;
        ip.x += ip.vx * dt;
        ip.y += ip.vy * dt;
        ip.life -= dt * 2.2;

        if (d < 6 || ip.life <= 0) {
          intakeParticles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(ip.x, ip.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(125, 211, 252, ${ip.life * 0.9})`;
        ctx.fill();
      }

      // 3. STRAIGHT REPULSOR LIGHT BEAM
      if (state.firing) {
        // Layer A: Wide Volumetric Plasma Aura
        ctx.beginPath();
        ctx.moveTo(palmX, palmY);
        ctx.lineTo(endX, endY);
        ctx.strokeStyle = `rgba(0, 217, 255, ${0.28 * state.charge})`;
        ctx.lineWidth = 24 * state.charge;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Layer B: Straight Plasma Sheath with tight harmonic ripple
        ctx.beginPath();
        ctx.moveTo(palmX, palmY);
        const segments = prefersReduced ? 2 : 16;
        for (let s = 1; s <= segments; s++) {
          const t = s / segments;
          const jitter =
            s === segments || prefersReduced
              ? 0
              : Math.sin(t * 16 - state.wavePhase) * 1.8 * state.charge;
          ctx.lineTo(palmX + dx * t + nx * jitter, palmY + dy * t + ny * jitter);
        }
        ctx.strokeStyle = `rgba(125, 211, 252, ${0.84 * state.charge})`;
        ctx.lineWidth = 8.5 * state.charge;
        ctx.stroke();

        // Layer C: Razor-Sharp Straight White-Hot Core
        ctx.beginPath();
        ctx.moveTo(palmX, palmY);
        ctx.lineTo(endX, endY);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.98 * state.charge})`;
        ctx.lineWidth = 3 * state.charge;
        ctx.stroke();

        // Traveling Shockwave Rings along straight beam
        if (!prefersReduced && Math.random() < 0.38) {
          shockwaves.push({ t: 0, speed: 3.6 });
        }
        for (let i = shockwaves.length - 1; i >= 0; i--) {
          const sw = shockwaves[i];
          sw.t += sw.speed * dt;
          if (sw.t >= 1) {
            shockwaves.splice(i, 1);
            continue;
          }
          const rx = palmX + dx * sw.t;
          const ry = palmY + dy * sw.t;
          const ringR = 6 + sw.t * 15;
          ctx.save();
          ctx.translate(rx, ry);
          ctx.rotate(Math.atan2(dy, dx));
          ctx.beginPath();
          ctx.ellipse(0, 0, ringR * 0.35, ringR, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(186, 230, 253, ${(1 - sw.t) * 0.85})`;
          ctx.lineWidth = 1.6;
          ctx.stroke();
          ctx.restore();
        }

        // Muzzle & Exit Sparks under Gravity + Bounce
        if (!prefersReduced && sparks.length < 60) {
          for (let k = 0; k < 2; k++) {
            const spread = (Math.random() - 0.5) * 0.55;
            const angle = Math.atan2(uy, ux) + spread;
            const speed = 150 + Math.random() * 220;
            sparks.push({
              x: palmX + ux * 12,
              y: palmY + uy * 12,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed - 35,
              life: 0.45 + Math.random() * 0.45,
              isAccent: Math.random() < 0.35,
            });
          }
        }
      } else {
        shockwaves.length = 0;
      }

      // 4. Integrate & Render Ballistic Sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.vy += 460 * dt;
        sp.vx *= 0.985;
        sp.vy *= 0.985;
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.life -= dt;

        if (sp.y > height - 4) {
          sp.y = height - 4;
          sp.vy = -Math.abs(sp.vy) * 0.6;
        }
        if (sp.x < 4) {
          sp.x = 4;
          sp.vx = Math.abs(sp.vx) * 0.65;
        }

        if (sp.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        const alpha = Math.min(1, sp.life * 1.4);
        ctx.beginPath();
        ctx.moveTo(sp.x, sp.y);
        ctx.lineTo(sp.x - sp.vx * 0.025, sp.y - sp.vy * 0.025);
        ctx.strokeStyle = sp.isAccent
          ? accentHex
          : `rgba(186, 230, 253, ${alpha})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      ctx.restore();

      // 5. Minimal Precision Targeting Reticle around Open Repulsor Palm
      ctx.save();
      const ringAlpha = isNearHand ? 0.9 : 0.42 + Math.sin(now * 0.003) * 0.14;
      const reticleR = isNearHand ? 19 - state.charge * 4 : 21;
      ctx.strokeStyle = isNearHand
        ? `rgba(125, 211, 252, ${ringAlpha})`
        : accentHex;
      ctx.globalAlpha = isNearHand ? 0.92 : 0.5;
      ctx.lineWidth = 1.25;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(palmX, palmY, reticleR, now * 0.0012, now * 0.0012 + Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      if (!isNearHand) {
        ctx.globalAlpha = 0.78;
        ctx.font = '600 9px "JetBrains Mono", monospace';
        ctx.fillStyle = pTheme.hex.white;
        ctx.textAlign = 'right';
        ctx.fillText('HOVER HAND', palmX - 26, palmY + 3);
      }
      ctx.restore();

      hudTick++;
      if (onTelemetry && hudTick % 5 === 0) {
        onTelemetry({
          powerKw: Math.round(state.charge * 1240),
          status: state.firing ? 'BEAM FIRING' : state.charge > 0.05 ? 'CHARGING' : 'STANDBY',
          recoilN: state.firing ? Math.round(state.charge * 340) : 0,
          dt: (dt * 1000).toFixed(1),
          firing: state.firing,
        });
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', resize);
    };
  }, [onTelemetry, rawKickX, rawKickY, rawRotateX, rawRotateY]);

  return (
    <div
      style={{ perspective: 900 }}
      className="relative w-full aspect-square max-w-[360px] sm:max-w-[400px] mx-auto flex items-center justify-center"
    >
      <motion.div
        ref={containerRef}
        style={{
          rotateX,
          rotateY,
          x: kickX,
          y: kickY,
          transformStyle: 'preserve-3d',
        }}
        data-cursor="drag"
        className="relative w-full h-full rounded-xl overflow-hidden border border-nexus-border bg-nexus-ink shadow-2xl cursor-crosshair select-none touch-none"
      >
        <img
          src="/ironman-mk50.webp"
          alt="Iron Man Mark 50 Interactive Repulsor"
          draggable={false}
          className="w-full h-full object-cover pointer-events-none select-none"
        />

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 55% 45%, transparent 45%, rgba(8, 10, 14, 0.58) 100%)',
          }}
        />

        {sheenPos.active && (
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-200"
            style={{
              background: `radial-gradient(circle 140px at ${sheenPos.x}% ${sheenPos.y}%, rgba(255,255,255,0.12), transparent 70%)`,
            }}
          />
        )}

        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            manualBurstRef.current?.();
          }}
          className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded bg-nexus-ink/85 hover:bg-nexus-lime text-nexus-white hover:text-nexus-ink border border-nexus-border hover:border-nexus-lime font-mono text-[10px] uppercase tracking-wider transition-colors backdrop-blur-sm"
        >
          Fire Repulsor
        </button>
      </motion.div>
    </div>
  );
}
