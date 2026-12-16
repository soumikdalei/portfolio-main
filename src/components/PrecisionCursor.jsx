import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useTheme } from '../theme/ThemeContext';

/**
 * Precision Engineering Reticle Cursor
 * Dynamically reflects the active UI/UX palette.
 */
export default function PrecisionCursor() {
  const { palette } = useTheme();
  const [enabled, setEnabled] = useState(false);
  const [hoverState, setHoverState] = useState('default');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    setEnabled(true);

    const onMouseMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target;
      if (target && target.closest) {
        if (target.closest('[data-cursor="drag"]')) {
          setHoverState('drag');
        } else if (target.closest('a, button, input, textarea, [role="button"]')) {
          setHoverState('interactive');
        } else {
          setHoverState('default');
        }
      }
    };

    const onMouseLeave = () => {
      cursorX.set(-100);
      cursorY.set(-100);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  const accentRgb = palette.rgb.accent.replaceAll(' ', ',');
  const secRgb = palette.rgb.secondary.replaceAll(' ', ',');

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] hidden lg:block" aria-hidden="true">
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: hoverState === 'interactive' ? 40 : hoverState === 'drag' ? 48 : 24,
          height: hoverState === 'interactive' ? 40 : hoverState === 'drag' ? 48 : 24,
          borderColor:
            hoverState === 'interactive'
              ? `rgba(${accentRgb}, 0.9)`
              : hoverState === 'drag'
              ? `rgba(${secRgb}, 0.9)`
              : `rgba(${accentRgb}, 0.4)`,
          scale: hoverState === 'interactive' ? 1.05 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 rounded-full border mix-blend-difference"
      />
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-nexus-lime"
      />
    </div>
  );
}
