import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import XpChip from './XpChip.jsx';
import LangSwitch from './LangSwitch.jsx';
import { useStore } from '../lib/store.jsx';

// One snap with a small overshoot, like a destination blind stepping one course. Never a glide.
export const STEP = { type: 'spring', stiffness: 520, damping: 24, mass: 0.9 };

// The chapter header: a bus destination board. The previous stop shows half above a seam,
// the current stop (route number + title) fills the window, the next stop shows half below.
export default function DestinationBoard({ num, label, title, prev, next }) {
  const { t } = useStore();
  return (
    <header className="board">
      <div className="board-bar">
        <Link to="/" className="board-home">
          {t.contents}
        </Link>
        <div className="band-tools">
          <XpChip />
          <LangSwitch />
        </div>
      </div>
      <div className="board-roll">
        <p className="course course-prev" aria-hidden="true">
          {prev ?? ' '}
        </p>
        <span className="seam" aria-hidden="true" />
        <AnimatePresence mode="popLayout" initial={true}>
          <motion.div key={num} className="course course-now" initial={{ y: '60%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-60%', opacity: 0 }} transition={STEP}>
            <span className="route-num" aria-hidden="true">
              {num}
            </span>
            <h1>
              <span className="sr-only">{label}: </span>
              {title}
            </h1>
          </motion.div>
        </AnimatePresence>
        <span className="seam" aria-hidden="true" />
        <p className="course course-next" aria-hidden="true">
          {next ?? ' '}
        </p>
      </div>
    </header>
  );
}

// Sticky "current window": once the board scrolls away, this strip shows the section you are
// reading and rolls to the next one (snap + overshoot) as you scroll.
export function CurrentWindow({ route, number, heading }) {
  return (
    <div className="window" aria-hidden="true">
      <span className="window-route">{route}</span>
      <span className="window-glass">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={number} className="window-legend" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={STEP}>
            <b>{number}</b> {heading}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  );
}
