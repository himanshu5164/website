import { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import Icon from './Icon.jsx';
import { useStore } from '../lib/store.jsx';

// Chapter spot colours plus highlighter yellow: confetti made of the book's own inks.
const INKS = ['#0a7a4b', '#1d4fd8', '#b8166f', '#c25e00', '#00727c', '#ffe24a'];
const PIECES = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2 + (i % 2 ? 0.2 : -0.1);
  const dist = 70 + (i % 4) * 18;
  return { x: Math.cos(angle) * dist, y: Math.sin(angle) * dist - 30, r: (i * 47) % 360, c: INKS[i % INKS.length] };
});

// "+50 XP" toast with a short burst. One at a time; gone after 1.6s.
export default function Celebrate() {
  const { celebration, clearCelebration } = useStore();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!celebration) return undefined;
    const id = setTimeout(clearCelebration, 1600);
    return () => clearTimeout(id);
  }, [celebration]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="celebrate" aria-live="polite">
      <AnimatePresence>
        {celebration && (
          <motion.div
            key={celebration.id}
            className="celebrate-toast"
            initial={{ opacity: 0, y: reduce ? 0 : 16, scale: reduce ? 1 : 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduce ? 0 : -10, transition: { duration: 0.2 } }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            {!reduce &&
              PIECES.map((p, i) => (
                <motion.span
                  key={i}
                  className="confetti"
                  style={{ background: p.c }}
                  initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
                  animate={{ x: p.x, y: p.y + 40, rotate: p.r, opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.2, 0.7, 0.3, 1] }}
                />
              ))}
            <Icon name="bolt" size={18} />
            <strong>+{celebration.points} XP</strong>
            <span>{celebration.label}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
