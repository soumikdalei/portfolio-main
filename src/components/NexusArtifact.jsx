import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function NexusArtifact() {
  const mountRef = useRef(null);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer, scene, camera, frameId;
    let coreMesh, innerMesh, ringOuter, ringInner, pointsMesh;

    try {
      scene = new THREE.Scene();
      const width = container.clientWidth || 360;
      const height = container.clientHeight || 360;

      camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
      camera.position.z = 5.2;

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.appendChild(renderer.domElement);

      // 1. Central Kinetic Core: Wireframe Icosahedron (Acid Lime #C5F36A)
      const coreGeo = new THREE.IcosahedronGeometry(1.25, 0);
      const coreMat = new THREE.MeshBasicMaterial({
        color: 0xC5F36A,
        wireframe: true,
        transparent: true,
        opacity: 0.88
      });
      coreMesh = new THREE.Mesh(coreGeo, coreMat);
      scene.add(coreMesh);

      // 2. Inner Nested Octahedron Core (Mineral White #F0EEE7)
      const innerGeo = new THREE.OctahedronGeometry(0.75, 0);
      const innerMat = new THREE.MeshBasicMaterial({
        color: 0xF0EEE7,
        wireframe: true,
        transparent: true,
        opacity: 0.42
      });
      innerMesh = new THREE.Mesh(innerGeo, innerMat);
      coreMesh.add(innerMesh);

      // 3. Orbital Caliper Gimbal: Outer Torus Ring (Graphite #333735)
      const ringOuterGeo = new THREE.TorusGeometry(1.9, 0.015, 8, 64);
      const ringOuterMat = new THREE.MeshBasicMaterial({
        color: 0x333735,
        transparent: true,
        opacity: 0.7
      });
      ringOuter = new THREE.Mesh(ringOuterGeo, ringOuterMat);
      ringOuter.rotation.x = Math.PI / 3;
      scene.add(ringOuter);

      // 4. Orbital Caliper Gimbal: Inner Torus Ring (Acid Lime #C5F36A)
      const ringInnerGeo = new THREE.TorusGeometry(2.15, 0.012, 8, 64);
      const ringInnerMat = new THREE.MeshBasicMaterial({
        color: 0xC5F36A,
        transparent: true,
        opacity: 0.35
      });
      ringInner = new THREE.Mesh(ringInnerGeo, ringInnerMat);
      ringInner.rotation.y = Math.PI / 4;
      scene.add(ringInner);

      // 5. Orbital Vertices / Coordinate Beacons (Acid Lime #C5F36A)
      const pointsGeo = new THREE.BufferGeometry();
      const pointCount = 24;
      const positions = new Float32Array(pointCount * 3);
      for (let i = 0; i < pointCount; i++) {
        const u = Math.random();
        const v = Math.random();
        const theta = u * 2.0 * Math.PI;
        const phi = Math.acos(2.0 * v - 1.0);
        const r = 2.0 + Math.random() * 0.35;
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = r * Math.cos(phi);
      }
      pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const pointsMat = new THREE.PointsMaterial({
        color: 0xC5F36A,
        size: 0.055,
        transparent: true,
        opacity: 0.95
      });
      pointsMesh = new THREE.Points(pointsGeo, pointsMat);
      scene.add(pointsMesh);

      // Pointer Raycasting / Parallax with Damping
      let mouseX = 0;
      let mouseY = 0;
      const handleMouseMove = (e) => {
        const rect = container.getBoundingClientRect();
        mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      };
      window.addEventListener('mousemove', handleMouseMove, { passive: true });

      const handleResize = () => {
        if (!container || !renderer || !camera) return;
        const w = container.clientWidth;
        const h = container.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);

      // Animation Loop with Visibility Optimization
      let clock = new THREE.Clock();
      const animate = () => {
        frameId = requestAnimationFrame(animate);
        if (document.hidden) return; // Pause when offscreen to preserve battery & GPU

        const elapsedTime = clock.getElapsedTime();

        coreMesh.rotation.x = elapsedTime * 0.22;
        coreMesh.rotation.y = elapsedTime * 0.32;

        innerMesh.rotation.x = -elapsedTime * 0.18;
        innerMesh.rotation.z = elapsedTime * 0.25;

        ringOuter.rotation.z = -elapsedTime * 0.14;
        ringOuter.rotation.x = Math.PI / 3 + Math.sin(elapsedTime * 0.5) * 0.08;

        ringInner.rotation.x = elapsedTime * 0.18;
        ringInner.rotation.y = Math.PI / 4 + Math.cos(elapsedTime * 0.4) * 0.08;

        pointsMesh.rotation.y = elapsedTime * 0.07;

        // Smooth Pointer Parallax Damping
        scene.rotation.y += (mouseX * 0.35 - scene.rotation.y) * 0.06;
        scene.rotation.x += (-mouseY * 0.35 - scene.rotation.x) * 0.06;

        renderer.render(scene, camera);
      };

      animate();

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(frameId);
        if (renderer.domElement && container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
        coreGeo.dispose();
        coreMat.dispose();
        innerGeo.dispose();
        innerMat.dispose();
        ringOuterGeo.dispose();
        ringOuterMat.dispose();
        ringInnerGeo.dispose();
        ringInnerMat.dispose();
        pointsGeo.dispose();
        pointsMat.dispose();
        renderer.dispose();
      };
    } catch (err) {
      console.warn('WebGL init failed:', err);
      setHasWebGL(false);
    }
  }, []);

  return (
    <div className="relative w-full aspect-square max-w-[360px] sm:max-w-[420px] mx-auto flex items-center justify-center">
      {/* Three.js Canvas Container */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* SVG Graceful Fallback if WebGL context is unavailable */}
      {!hasWebGL && (
        <div className="absolute inset-0 flex items-center justify-center p-6 text-nexus-muted font-mono text-xs text-center border border-nexus-border bg-nexus-surface rounded-xl">
          <svg viewBox="0 0 200 200" className="w-48 h-48 text-nexus-lime">
            <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" fill="none" />
            <polygon points="100,30 160,150 40,150" stroke="#C5F36A" strokeWidth="1.5" fill="none" />
            <circle cx="100" cy="100" r="40" stroke="#F0EEE7" strokeWidth="1" fill="none" />
          </svg>
        </div>
      )}
    </div>
  );
}
