import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function NexusArtifact() {
  const mountRef = useRef(null);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer, scene, camera, frameId;
    let coreMesh, ringOuter, ringInner, pointsMesh;

    try {
      // Scene & Camera
      scene = new THREE.Scene();
      const width = container.clientWidth || 320;
      const height = container.clientHeight || 320;

      camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
      camera.position.z = 5.2;

      // Renderer
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.appendChild(renderer.domElement);

      // 1. Central Kinetic Core: Wireframe Icosahedron
      const coreGeo = new THREE.IcosahedronGeometry(1.2, 0);
      const coreMat = new THREE.MeshBasicMaterial({
        color: 0xCCFF00, // Acid-Lime
        wireframe: true,
        transparent: true,
        opacity: 0.85
      });
      coreMesh = new THREE.Mesh(coreGeo, coreMat);
      scene.add(coreMesh);

      // 2. Inner Nested Octahedron
      const innerGeo = new THREE.OctahedronGeometry(0.7, 0);
      const innerMat = new THREE.MeshBasicMaterial({
        color: 0xFFFFFF,
        wireframe: true,
        transparent: true,
        opacity: 0.4
      });
      const innerMesh = new THREE.Mesh(innerGeo, innerMat);
      coreMesh.add(innerMesh);

      // 3. Orbital Caliper Gimbal: Outer Ring
      const ringOuterGeo = new THREE.TorusGeometry(1.8, 0.015, 8, 48);
      const ringOuterMat = new THREE.MeshBasicMaterial({
        color: 0x868892,
        transparent: true,
        opacity: 0.5
      });
      ringOuter = new THREE.Mesh(ringOuterGeo, ringOuterMat);
      ringOuter.rotation.x = Math.PI / 3;
      scene.add(ringOuter);

      // 4. Orbital Caliper Gimbal: Inner Ring
      const ringInnerGeo = new THREE.TorusGeometry(2.1, 0.012, 8, 48);
      const ringInnerMat = new THREE.MeshBasicMaterial({
        color: 0xCCFF00,
        transparent: true,
        opacity: 0.35
      });
      ringInner = new THREE.Mesh(ringInnerGeo, ringInnerMat);
      ringInner.rotation.y = Math.PI / 4;
      scene.add(ringInner);

      // 5. Orbital Vertices / Coordinate Beacons
      const pointsGeo = new THREE.BufferGeometry();
      const pointCount = 18;
      const positions = new Float32Array(pointCount * 3);
      for (let i = 0; i < pointCount; i++) {
        const u = Math.random();
        const v = Math.random();
        const theta = u * 2.0 * Math.PI;
        const phi = Math.acos(2.0 * v - 1.0);
        const r = 1.9 + Math.random() * 0.4;
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = r * Math.cos(phi);
      }
      pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const pointsMat = new THREE.PointsMaterial({
        color: 0xCCFF00,
        size: 0.05,
        transparent: true,
        opacity: 0.9
      });
      pointsMesh = new THREE.Points(pointsGeo, pointsMat);
      scene.add(pointsMesh);

      // Mouse Parallax Interaction
      let mouseX = 0;
      let mouseY = 0;
      const handleMouseMove = (e) => {
        const rect = container.getBoundingClientRect();
        mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      };
      window.addEventListener('mousemove', handleMouseMove, { passive: true });

      // Resize observer
      const handleResize = () => {
        if (!container || !renderer || !camera) return;
        const w = container.clientWidth;
        const h = container.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);

      // Animation Loop with Smooth Damping
      let clock = new THREE.Clock();
      const animate = () => {
        frameId = requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();

        // Autonomous kinetic rotations
        coreMesh.rotation.x = elapsedTime * 0.25;
        coreMesh.rotation.y = elapsedTime * 0.35;

        ringOuter.rotation.z = -elapsedTime * 0.15;
        ringOuter.rotation.x = Math.PI / 3 + Math.sin(elapsedTime * 0.5) * 0.1;

        ringInner.rotation.x = elapsedTime * 0.2;
        ringInner.rotation.y = Math.PI / 4 + Math.cos(elapsedTime * 0.4) * 0.1;

        pointsMesh.rotation.y = elapsedTime * 0.08;

        // Pointer Parallax
        scene.rotation.y += (mouseX * 0.4 - scene.rotation.y) * 0.05;
        scene.rotation.x += (-mouseY * 0.4 - scene.rotation.x) * 0.05;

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
        ringOuterGeo.dispose();
        ringOuterMat.dispose();
        ringInnerGeo.dispose();
        ringInnerMat.dispose();
        pointsGeo.dispose();
        pointsMat.dispose();
        renderer.dispose();
      };
    } catch (err) {
      console.warn('WebGL init failed or not supported:', err);
      setHasWebGL(false);
    }
  }, []);

  return (
    <div className="relative w-full aspect-square max-w-[360px] sm:max-w-[420px] mx-auto flex items-center justify-center">
      {/* Three.js Container */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Graceful Fallback if WebGL unavailable */}
      {!hasWebGL && (
        <div className="absolute inset-0 flex items-center justify-center p-6 text-nexus-muted font-mono text-xs text-center border border-nexus-border bg-nexus-surface rounded-xl">
          <svg viewBox="0 0 200 200" className="w-48 h-48 text-nexus-lime">
            <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" fill="none" />
            <polygon points="100,30 160,150 40,150" stroke="#CCFF00" strokeWidth="1.5" fill="none" />
            <circle cx="100" cy="100" r="40" stroke="white" strokeWidth="1" fill="none" />
          </svg>
        </div>
      )}
    </div>
  );
}
