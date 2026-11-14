# PROJECT NEXUS — A DIGITAL UNIVERSE
## Master Visual Identity, Colour Grading & Motion Design System

---

### 1. Unified Colour Grading & Foundational Tokens

The visual foundation uses a calibrated cinematic palette designed for deep shadow separation, natural warmth, and restrained illumination:

| Token Name | Hex / RGBA Value | Semantic Role |
| :--- | :--- | :--- |
| `nexus-ink` | `#101211` | Primary Ink Black canvas — organic deep carbon with warm undertones |
| `nexus-white` | `#F0EEE7` | Mineral White — stark, readable typography without optical glare |
| `nexus-lime` | `#C5F36A` | Acid Lime — high-fashion brutalist accent for focal highlights & active nodes |
| `nexus-graphite` | `#333735` | Graphite — architectural borders, midtone surfaces, and framing elements |
| `nexus-cobalt` | `#5678FF` | Electric Cobalt — restrained technical vector traces & network links |
| `nexus-warm` | `#B8B4AA` | Warm Grey — editorial metadata, timestamps, and secondary captions |
| `nexus-surface` | `#181B1A` | Elevated container surface in dark environments |
| `nexus-elevated` | `#222624` | Inspection layers, popovers, and terminal buffers |
| `nexus-paper` | `#EAE6DF` | Warm Raw Ivory Paper for editorial sections |
| `nexus-paper-surface`| `#E0DBD2`| Elevated ivory card layer |
| `nexus-paper-text` | `#101211` | High-contrast ink typography on paper broadsheets |

---

### 2. Centralized Motion Design System

All motion is governed by `src/utils/motion.js` using consistent durations, easing curves, and spring configs:

- **Duration Tokens:**
  - `fast`: `0.2s` (instant UI feedback, hover, micro-toggles)
  - `standard`: `0.55s` (section cards, dialog scale-in)
  - `cinematic`: `0.85s` (masked typography line reveals, hero entrance)
  - `long`: `1.1s` (Three.js camera transitions, subtle spatial drift)
- **Cinematic Easing Curve:** `cubic-bezier(0.16, 1, 0.3, 1)` — physically believable deceleration without cartoonish bounce.
- **Spring Configurations:**
  - `subtle`: `{ stiffness: 120, damping: 20, mass: 0.8 }`
  - `interactive`: `{ stiffness: 240, damping: 24, mass: 0.5 }`

---

### 3. Alternating Environmental Rhythm & Section Progression

```
┌────────────────────────────────────────────────────────────────────────┐
│  00 // HERO: Ink Black (#101211)                                       │
│        Monumental Headline · Procedural Three.js 3D Kinetic Artifact   │
├────────────────────────────────────────────────────────────────────────┤
│  01 // THESIS: Warm Raw Ivory Paper (#EAE6DF)                          │
│        Editorial Broadsheet · Serif Axiom · 4 Operational Principles   │
├────────────────────────────────────────────────────────────────────────┤
│  02 // UNIVERSE: Ink Black (#101211)                                   │
│        8-Domain Interconnected Topology Graph · Animated Flux Lines    │
├────────────────────────────────────────────────────────────────────────┤
│  03 // CASE STUDIES: Ink Black & Graphite                              │
│        Bottleneck / Resolution Spreads · Terminal Benchmarks · Modals  │
├────────────────────────────────────────────────────────────────────────┤
│  04 // FIELD NOTES: Ink Black (#101211)                                │
│        Personal Engineering Journal · Systems Thinking & Observations  │
├────────────────────────────────────────────────────────────────────────┤
│  05 // LEDGER: Warm Raw Ivory Paper (#EAE6DF)                          │
│        Chronological Ledger · Tenure & Academic Lineage                │
├────────────────────────────────────────────────────────────────────────┤
│  06 // DOSSIER: Ink Black (#101211)                                    │
│        Verified Cryptographic Credentials · Official PDF Download Engine│
├────────────────────────────────────────────────────────────────────────┤
│  07 // TRANSMISSION: Ink Black (#101211)                               │
│        Direct Ingestion Protocol · 1-Click Clipboard · Encrypted Form  │
├────────────────────────────────────────────────────────────────────────┤
│  FOOTER: Telemetry Footprint · Coordinates · Local Clock · WebGL Status│
└────────────────────────────────────────────────────────────────────────┘
```

---

### 4. Verified Signature Interactions

1. **Three.js Procedural Kinetic Artifact (`NexusArtifact.jsx`):**
   - Evolving wireframe icosahedron and nested octahedron core surrounded by dual orthogonal orbital caliper rings in `#C5F36A` and `#F0EEE7`.
   - Smooth mouse parallax with damping. Pauses on offscreen tabs to ensure 100% Core Web Vitals efficiency.
2. **Universal Command Palette (`CommandPalette.jsx` · `Ctrl/Cmd + K`):**
   - Full keyboard navigation across all 8 sections, CLI launch, and PDF download.
3. **Interactive CLI Terminal (`NexusTerminal.jsx`):**
   - Executable commands: `help`, `about`, `skills`, `projects`, `fieldnotes`, `resume`, `contact`, `clear`.
4. **Interactive Engineering Universe (`NexusUniverse.jsx`):**
   - 8 interconnected domains with animated SVG flux vectors and telemetry inspection.
5. **Verified Dossier Portal (`NexusDossier.jsx`):**
   - Delivers official PDF download from `public/resume.pdf` with valid file delivery.
