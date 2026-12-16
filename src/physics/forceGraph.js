/**
 * 2D Force-Directed & Spring-Damper Physics Engine
 * Implements semi-implicit Euler integration with:
 * - Hooke's Law spring edges
 * - Inverse-square electrostatic repulsion
 * - Boundary collision with coefficient of restitution
 * - Viscous damping & interactive pointer drag/repel fields
 */

export class ForcePhysicsSimulation {
  constructor(nodes, edges, bounds = { width: 800, height: 500 }, options = {}) {
    this.bounds = bounds;
    this.damping = options.damping ?? 0.89;
    this.repulsionStrength = options.repulsionStrength ?? 64000;
    this.springStiffness = options.springStiffness ?? 0.042;
    this.restLength = options.restLength ?? 172;
    this.centerGravity = options.centerGravity ?? 0.011;
    this.restitution = options.restitution ?? 0.72;
    this.padding = options.padding ?? 66;

    this.nodes = nodes.map((n, i) => {
      const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
      const rx = bounds.width * 0.34;
      const ry = bounds.height * 0.31;
      return {
        ...n,
        x: bounds.width / 2 + Math.cos(angle) * rx,
        y: bounds.height / 2 + Math.sin(angle) * ry,
        vx: 0,
        vy: 0,
        fx: 0,
        fy: 0,
        mass: n.mass || 1.0,
        radius: n.radius || 28,
        pinned: false,
      };
    });

    this.edges = edges;
    this.draggedNodeId = null;
    this.pointer = { x: -9999, y: -9999, active: false };
    this.kineticEnergy = 0;
  }

  resize(width, height) {
    if (width <= 0 || height <= 0) return;
    const sx = width / (this.bounds.width || width);
    const sy = height / (this.bounds.height || height);
    this.bounds = { width, height };
    for (const node of this.nodes) {
      node.x *= sx;
      node.y *= sy;
    }
  }

  setPointer(x, y, active) {
    this.pointer = { x, y, active };
    if (this.draggedNodeId) {
      const node = this.nodes.find((n) => n.id === this.draggedNodeId);
      if (node) {
        // Compute instantaneous velocity when dragging so throwing has real momentum
        node.vx = (x - node.x) * 0.45;
        node.vy = (y - node.y) * 0.45;
        node.x = Math.max(this.padding, Math.min(this.bounds.width - this.padding, x));
        node.y = Math.max(this.padding, Math.min(this.bounds.height - this.padding, y));
      }
    }
  }

  startDrag(nodeId) {
    this.draggedNodeId = nodeId;
    const node = this.nodes.find((n) => n.id === nodeId);
    if (node) {
      node.pinned = true;
    }
  }

  endDrag() {
    if (this.draggedNodeId) {
      const node = this.nodes.find((n) => n.id === this.draggedNodeId);
      if (node) {
        node.pinned = false;
      }
    }
    this.draggedNodeId = null;
  }

  applyImpulse(nodeId, ix, iy) {
    const node = this.nodes.find((n) => n.id === nodeId);
    if (node) {
      node.vx += ix / node.mass;
      node.vy += iy / node.mass;
    }
  }

  step(dt = 1) {
    const clampedDt = Math.min(dt, 2.0);
    const cx = this.bounds.width / 2;
    const cy = this.bounds.height / 2;

    // 1. Reset forces
    for (const node of this.nodes) {
      node.fx = 0;
      node.fy = 0;
    }

    // 2. Pairwise Coulomb repulsion
    for (let i = 0; i < this.nodes.length; i++) {
      for (let j = i + 1; j < this.nodes.length; j++) {
        const a = this.nodes[i];
        const b = this.nodes[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let distSq = dx * dx + dy * dy;
        if (distSq < 400) distSq = 400;
        const dist = Math.sqrt(distSq);
        const force = this.repulsionStrength / distSq;
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;

        a.fx -= fx;
        a.fy -= fy;
        b.fx += fx;
        b.fy += fy;
      }
    }

    // 3. Hooke's Law spring attraction along edges
    for (const edge of this.edges) {
      const a = this.nodes.find((n) => n.id === edge.source);
      const b = this.nodes.find((n) => n.id === edge.target);
      if (!a || !b) continue;

      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.sqrt(dx * dx + dy * dy) || 1;
      const targetLen = edge.length || this.restLength;
      const displacement = dist - targetLen;
      const force = this.springStiffness * displacement;

      const fx = (dx / dist) * force;
      const fy = (dy / dist) * force;

      a.fx += fx;
      a.fy += fy;
      b.fx -= fx;
      b.fy -= fy;
    }

    // 4. Centering gravity + subtle pointer field interaction
    for (const node of this.nodes) {
      node.fx += (cx - node.x) * this.centerGravity * node.mass;
      node.fy += (cy - node.y) * this.centerGravity * node.mass;

      if (this.pointer.active && !this.draggedNodeId) {
        const pdx = node.x - this.pointer.x;
        const pdy = node.y - this.pointer.y;
        const pDistSq = pdx * pdx + pdy * pdy;
        if (pDistSq > 100 && pDistSq < 18000) {
          const pDist = Math.sqrt(pDistSq);
          // Gentle radial displacement field near cursor
          const repel = (1 - pDist / 135) * 1.4;
          node.fx += (pdx / pDist) * repel;
          node.fy += (pdy / pDist) * repel;
        }
      }
    }

    // 5. Semi-implicit Euler integration + wall restitution
    let totalEnergy = 0;
    const minX = this.padding;
    const maxX = Math.max(this.padding + 10, this.bounds.width - this.padding);
    const minY = this.padding;
    const maxY = Math.max(this.padding + 10, this.bounds.height - this.padding);

    for (const node of this.nodes) {
      if (node.pinned) {
        totalEnergy += 0.5 * node.mass * (node.vx * node.vx + node.vy * node.vy);
        continue;
      }

      node.vx = (node.vx + (node.fx / node.mass) * clampedDt) * this.damping;
      node.vy = (node.vy + (node.fy / node.mass) * clampedDt) * this.damping;

      // Velocity cap for stability
      const speed = Math.sqrt(node.vx * node.vx + node.vy * node.vy);
      if (speed > 24) {
        node.vx = (node.vx / speed) * 24;
        node.vy = (node.vy / speed) * 24;
      }

      node.x += node.vx * clampedDt;
      node.y += node.vy * clampedDt;

      // Elastic wall collisions
      if (node.x < minX) {
        node.x = minX;
        node.vx = Math.abs(node.vx) * this.restitution;
      } else if (node.x > maxX) {
        node.x = maxX;
        node.vx = -Math.abs(node.vx) * this.restitution;
      }

      if (node.y < minY) {
        node.y = minY;
        node.vy = Math.abs(node.vy) * this.restitution;
      } else if (node.y > maxY) {
        node.y = maxY;
        node.vy = -Math.abs(node.vy) * this.restitution;
      }

      totalEnergy += 0.5 * node.mass * (node.vx * node.vx + node.vy * node.vy);
    }

    this.kineticEnergy = totalEnergy;
  }
}
