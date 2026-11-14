/**
 * PROJECT NEXUS // CENTRALIZED MOTION DESIGN SYSTEM
 * 
 * Consistent animation tokens, easing curves, spring physics,
 * and reusable motion variants across all components.
 */

export const motionTokens = {
  durations: {
    fast: 0.2,
    standard: 0.55,
    cinematic: 0.85,
    long: 1.1,
  },
  easings: {
    cinematic: [0.16, 1, 0.3, 1],
    smoothOut: [0.22, 1, 0.36, 1],
    gentle: [0.4, 0, 0.2, 1],
  },
  springs: {
    subtle: { stiffness: 120, damping: 20, mass: 0.8 },
    magnetic: { stiffness: 160, damping: 18, mass: 0.6 },
    interactive: { stiffness: 240, damping: 24, mass: 0.5 },
  }
};

// Masked Vertical Typography Reveal Variant
export const maskedLineVariant = {
  hidden: { y: '110%', opacity: 0 },
  visible: (custom = 0) => ({
    y: 0,
    opacity: 1,
    transition: {
      duration: motionTokens.durations.cinematic,
      delay: custom * 0.1,
      ease: motionTokens.easings.cinematic,
    },
  }),
};

// General Section Fade-Up Variant
export const fadeUpVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: motionTokens.durations.standard,
      delay: custom * 0.08,
      ease: motionTokens.easings.cinematic,
    },
  }),
};

// Staggered Container
export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

// Dialog & Modal Zoom-In
export const modalScaleVariant = {
  hidden: { opacity: 0, scale: 0.95, y: 12 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: motionTokens.durations.fast + 0.1,
      ease: motionTokens.easings.cinematic,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 12,
    transition: {
      duration: motionTokens.durations.fast,
      ease: motionTokens.easings.smoothOut,
    },
  },
};
