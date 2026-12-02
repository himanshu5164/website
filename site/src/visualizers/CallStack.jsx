import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Icon from '../components/Icon.jsx';
import CodeLines from './CodeLines.jsx';
import { useStore } from '../lib/store.jsx';
import { code } from '../lib/content.js';
import { factorialSteps } from '../lib/steps.js';

// factorial(n) on the call stack: frames pile up on the way down and come off on the way back.
export default function CallStack() {
  const { t } = useStore();
  const [draft, setDraft] = useState('4');
  const [n, setN] = useState(4);
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const steps = useMemo(() => factorialSteps(n), [n]);
  const last = steps.length - 1;
  const now = Math.min(at, last);
  const s = steps[now];

  useEffect(() => {
    if (!playing) return undefined;
    if (at >= last) {
      setPlaying(false);
      return undefined;
    }
    const id = setTimeout(() => setAt((a) => a + 1), 1300);
    return () => clearTimeout(id);
  }, [playing, at, last]);

  const say =
    s.kind === 'call' ? t.stackCall(s.k) : s.kind === 'base' ? t.stackBase : s.kind === 'return' ? t.stackReturn(s.k, s.got, s.value) : t.stackDone(n, s.value);
  const top = [...s.stack].reverse(); // newest call first, like a pile

  return (
    <figure className="widget">
      <p className="widget-title">{t.stackTitle}</p>
      <div className="widget-params">
        <label>
          n
          <input
            type="text"
            inputMode="numeric"
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              const v = Number(e.target.value);
              if (Number.isInteger(v) && v >= 1 && v <= 8) {
                setN(v);
                setAt(0);
                setPlaying(false);
              }
            }}
          />
        </label>
        <p className="widget-note">{t.stackNote}</p>
      </div>

      <ol className="callstack" aria-label={t.stackTitle}>
        <AnimatePresence initial={false}>
          {top.map((f, i) => (
            <motion.li
              key={f.n}
              layout
              className={`frame${i === 0 ? ' is-top' : ''}${f.value !== null ? ' is-answered' : ''}`}
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            >
              <code className="frame-call">factorial({f.n})</code>
              <span className="frame-state">{f.value === null ? t.stackWaiting(f.n - 1) : t.stackReturns(f.value)}</span>
            </motion.li>
          ))}
        </AnimatePresence>
        <li className="frame is-main">
          <code className="frame-call">main()</code>
          <span className="frame-state">{s.kind === 'done' ? t.stackGot(s.value) : t.stackWaiting(n)}</span>
        </li>
      </ol>

      <p className="widget-say" aria-live="polite">
        {say}
      </p>

      <div className="stepper">
        <button className="btn btn-quiet btn-icon" onClick={() => setAt(Math.max(0, now - 1))} disabled={now === 0} aria-label={t.stepBack}>
          <Icon name="back" />
        </button>
        <button
          className="btn btn-ink"
          onClick={() => {
            if (at >= last) {
              setAt(0);
              setPlaying(true);
            } else setPlaying(!playing);
          }}
        >
          <Icon name={playing ? 'pause' : 'play'} size={14} />
          {playing ? t.pause : at >= last ? t.restart : t.play}
        </button>
        <button className="btn btn-quiet btn-icon" onClick={() => setAt(Math.min(last, now + 1))} disabled={now >= last} aria-label={t.stepForward}>
          <Icon name="forward" />
        </button>
        <span className="stepper-count">
          {t.step} {now + 1} {t.of} {steps.length}
        </span>
      </div>

      <CodeLines source={code('ch04/02_factorial.cpp')} from={5} to={11} mark={s.line} />
    </figure>
  );
}
