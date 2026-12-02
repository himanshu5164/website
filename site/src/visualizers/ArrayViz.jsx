import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Icon from '../components/Icon.jsx';
import CodeLines from './CodeLines.jsx';
import { useStore } from '../lib/store.jsx';
import { code } from '../lib/content.js';
import { binarySearchSteps, linearSearchSteps, insertSteps, deleteSteps, wherePos, WHERE } from '../lib/steps.js';

const SEATS = [42, 7, 19, 88, 3, 56];
const SORTED = [5, 12, 18, 23, 37, 41, 59, 64, 78, 90];
const LINE = [10, 20, 30, 40];

// Turns each algorithm's steps into frames: the array, which box is lit, and one sentence.
function framesFor(mode, p, t) {
  if (mode === 'linear') {
    return linearSearchSteps(SEATS, p.target).map((s) => ({
      array: SEATS,
      active: s.i,
      done: Boolean(s.done || s.found),
      line: s.line,
      text: s.done ? t.notFound : s.found ? t.found(s.i) : t.checking(s.i, s.value),
    }));
  }
  if (mode === 'binary') {
    return binarySearchSteps(SORTED, p.target).map((s) => ({
      array: SORTED,
      active: s.mid,
      range: [s.low, s.high],
      markers: s.mid === null ? null : { low: s.low, mid: s.mid, high: s.high },
      done: s.decision === 'found' || s.decision === 'missing',
      line: s.line,
      text:
        s.decision === 'found'
          ? t.hit(s.mid)
          : s.decision === 'missing'
            ? t.gone
            : s.decision === 'right'
              ? t.goRight(s.mid, s.value, p.target)
              : t.goLeft(s.mid, s.value, p.target),
    }));
  }
  if (mode === 'insert') {
    const steps = insertSteps(LINE, wherePos(LINE.length, 'add', p.where, p.pos), p.value);
    return steps.map((s, i) => ({
      array: s.array,
      active: s.active,
      done: i === steps.length - 1,
      text: s.kind === 'grow' ? t.makeRoom : s.kind === 'shift' ? t.shiftRight(s.from, s.active) : t.placeIt(s.active),
    }));
  }
  const steps = deleteSteps([...LINE, 50], wherePos(LINE.length + 1, 'del', p.where, p.pos));
  return steps.map((s, i) => ({
    array: s.array,
    active: s.active,
    done: i === steps.length - 1,
    text: s.kind === 'pick' ? t.pickIt(s.active) : s.kind === 'shift' ? t.shiftLeft(s.from, s.active) : t.dropLast,
  }));
}

const DEFAULTS = { linear: { target: 88 }, binary: { target: 41 }, insert: { where: 'begin', pos: 2, value: 15 }, remove: { where: 'begin', pos: 2 } };
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// Keeps what the reader is typing ("-", "") and only commits a whole number in range.
function NumField({ value, min, max, onCommit }) {
  const [draft, setDraft] = useState(null);
  return (
    <input
      type="text"
      inputMode="numeric"
      value={draft ?? String(value)}
      onChange={(e) => {
        setDraft(e.target.value);
        if (/^-?\d{1,4}$/.test(e.target.value.trim())) onCommit(clamp(Number(e.target.value), min, max));
      }}
      onBlur={() => setDraft(null)}
    />
  );
}

export default function ArrayViz() {
  const { t } = useStore();
  const [mode, setMode] = useState('linear');
  const [params, setParams] = useState(DEFAULTS);
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const p = params[mode];
  const frames = useMemo(() => framesFor(mode, p, t), [mode, p, t]);
  const last = frames.length - 1;
  const frame = frames[Math.min(at, last)];

  useEffect(() => {
    if (!playing) return undefined;
    if (at >= last) {
      setPlaying(false);
      return undefined;
    }
    const id = setTimeout(() => setAt((a) => a + 1), 1100);
    return () => clearTimeout(id);
  }, [playing, at, last]);

  // Insert and delete are about movement, so they start playing by themselves.
  const moves = (m) => m === 'insert' || m === 'remove';
  const change = (next) => {
    setPlaying(moves(mode));
    setAt(0);
    setParams({ ...params, [mode]: { ...p, ...next } });
  };
  const pick = (m) => {
    setMode(m);
    setAt(0);
    setPlaying(moves(m));
  };
  const maxPos = LINE.length; // insert: 0..4 in a 4-box line; delete: 0..4 in a 5-box line

  return (
    <figure className="widget">
      <p className="widget-title">{t.arrayTitle}</p>
      <div className="segmented" role="group" aria-label={t.step}>
        {['linear', 'binary', 'insert', 'remove'].map((m) => (
          <button key={m} aria-pressed={mode === m} onClick={() => pick(m)}>
            {t[m]}
          </button>
        ))}
      </div>

      {(mode === 'insert' || mode === 'remove') && (
        <div className="segmented is-three linked-where" role="group" aria-label={t.whereLabel}>
          {WHERE.map((w) => (
            <button key={w} aria-pressed={p.where === w} onClick={() => change({ where: w })}>
              {t.where[w]}
            </button>
          ))}
        </div>
      )}

      <div className="widget-params">
        {(mode === 'linear' || mode === 'binary') && (
          <label>
            {t.find}
            <NumField value={p.target} min={-999} max={999} onCommit={(v) => change({ target: v })} />
          </label>
        )}
        {mode === 'insert' && (
          <label>
            {t.value}
            <NumField value={p.value} min={-999} max={999} onCommit={(v) => change({ value: v })} />
          </label>
        )}
        {(mode === 'insert' || mode === 'remove') && p.where === 'any' && (
          <label>
            {t.at}
            <NumField value={p.pos} min={0} max={maxPos} onCommit={(v) => change({ pos: v })} />
          </label>
        )}
        {mode === 'binary' && <p className="widget-note">{t.sortedNote}</p>}
        {(mode === 'insert' || mode === 'remove') && <p className="widget-note">{t.arrayCost[mode][p.where]}</p>}
      </div>

      <div className="array-scroll">
        <ol className="array" aria-label={t.arrayCaption} style={{ '--n': frame.array.length }}>
          {frame.array.map((v, i) => {
            const out = frame.range && (i < frame.range[0] || i > frame.range[1]);
            const lit = i === frame.active;
            const marks = frame.markers ? ['low', 'mid', 'high'].filter((k) => frame.markers[k] === i) : [];
            return (
              <li key={i} className={`cell${lit ? ' is-lit' : ''}${out ? ' is-out' : ''}${lit && frame.done ? ' is-done' : ''}`}>
                <span className="cell-value">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={String(v)}
                      initial={{ y: -14, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 14, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {v ?? ''}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span className="cell-index">{i}</span>
                <span className="cell-markers">
                  {marks.map((m) => (
                    <span key={m}>{m}</span>
                  ))}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
      <figcaption className="widget-caption">{t.arrayCaption}</figcaption>

      <p className="widget-say" aria-live="polite">
        {frame.text}
      </p>

      <div className="stepper">
        <button className="btn btn-quiet btn-icon" onClick={() => setAt(Math.max(0, at - 1))} disabled={at === 0} aria-label={t.stepBack}>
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
        <button className="btn btn-quiet btn-icon" onClick={() => setAt(Math.min(last, at + 1))} disabled={at >= last} aria-label={t.stepForward}>
          <Icon name="forward" />
        </button>
        <span className="stepper-count">
          {t.step} {Math.min(at, last) + 1} {t.of} {frames.length}
        </span>
      </div>

      {mode === 'linear' && <CodeLines source={code('ch02/03_linear_search.cpp')} from={7} to={15} mark={frame.line} />}
      {mode === 'binary' && <CodeLines source={code('ch02/04_binary_search.cpp')} from={7} to={21} mark={frame.line} />}
    </figure>
  );
}
